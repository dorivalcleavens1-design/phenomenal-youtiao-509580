# Dorival Learning Institute - Connexion Supabase (test initial)

## Installation dans SPCK
1. Téléchargez et extrayez cette archive.
2. Ouvrez le dossier du projet dans SPCK.
3. Remplacez les anciens fichiers par ceux de cette archive.
4. Ouvrez `index.html` puis utilisez Preview avec une connexion Internet.
5. Vérifiez l'indicateur « Supabase connecté ».

## Ce que fait cette version
- Charge le client Supabase depuis un CDN.
- Utilise le Project URL correct (sans `/rest/v1/`) et la clé publishable.
- Effectue un test en lecture seule sur la table `cours`.
- N'envoie et ne modifie aucune donnée.

## Étape suivante
Nous devons vérifier les colonnes exactes des tables `cours`, `profils`, `leçons` et `Inscriptions` avant de connecter les formulaires d'ajout/modification. Ne partagez jamais une clé `secret` ou `service_role`.
