// Dorival Learning Institute: configuration publique Supabase.
// La clé publishable peut être utilisée dans le navigateur. Ne jamais mettre ici une secret/service_role key.
const SUPABASE_URL = "https://jtomxgokymoubflzxucg.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_dumoKCv5NL4We0JZFnffyA_7SMCI2aP";

let dliSupabase = null;
let dliConnection = { ok: false, message: "Connexion non vérifiée" };

async function testSupabaseConnection() {
  const badge = document.getElementById("connectionBadge");
  const label = document.getElementById("connectionLabel");
  try {
    if (!window.supabase || !window.supabase.createClient) throw new Error("La bibliothèque Supabase ne s'est pas chargée. Vérifiez Internet.");
    dliSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    // Test en lecture seule sur la table existante "cours".
    const { error } = await dliSupabase.from("cours").select("*").limit(1);
    if (error) throw error;
    dliConnection = { ok: true, message: "Supabase connecté" };
    if (badge) { badge.textContent = "Supabase connecté"; badge.className = "connection ok"; }
    if (label) label.textContent = "Supabase connecté";
  } catch (err) {
    const parts = [err.message || "Échec de connexion"];
    if (err.code) parts.push("Code: " + err.code);
    if (err.details) parts.push("Détails: " + err.details);
    if (err.hint) parts.push("Conseil: " + err.hint);
    dliConnection = { ok: false, message: parts.join(" | ") };
    if (badge) { badge.textContent = "Connexion à vérifier"; badge.className = "connection bad"; }
    if (label) label.textContent = "Connexion à vérifier";
    console.error("DLI Supabase:", err);
  }
  return dliConnection;
}
