# allemandmola

Cours d'allemand **statique** pour francophones (A0 → A1 → A2 → B1 → B2), avec interface 100 % française et format Goethe-Zertifikat.

## Ce qui est inclus maintenant

- Accueil « Jour X : leçon du jour » + bouton **Commencer**.
- Parcours A1 → A2 → B1 → B2 (structure prête ; A1 Jours 1–7 remplis).
- Leçon de 1 h en 6 étapes : Rappel (5 min), Vocabulaire (10 min), Grammaire (15 min), Écoute/répétition (10 min), Exercices (15 min), Mini-test (5 min, note /10 + correction).
- Audio avec la synthèse vocale du navigateur : français (fr-FR) pour les explications, allemand (de-DE) pour les phrases. Boutons lecture, pause, vitesse, répéter la phrase.
- Dialogue court par leçon, lexique (mot + article + prononciation), « Mes mots » (☆), mots à revoir, test de niveau de départ.
- Progression, série de jours (streak), badges, sauvegarde `localStorage`, export/import de la sauvegarde.
- PWA : `manifest.webmanifest` + `sw.js` → installation sur l'écran d'accueil et fonctionnement hors connexion après la première ouverture.
- Conception mobile d'abord : gros boutons, navigation au pouce, texte lisible.

## Fichiers

- `index.html` — structure de l'application.
- `styles.css` — style mobile d'abord.
- `app.js` — logique (navigation, leçons, audio, exercices, sauvegarde).
- `data/a1.js` — contenu des leçons A1 (Jours 1–7). Ajoute d'autres leçons dans `window.COURSE.lessons` en copiant le même modèle.
- `sw.js`, `manifest.webmanifest`, `icon.svg` — hors connexion / installation.
- `index.legacy.html` — copie de l'ancienne version, gardée comme sauvegarde (non utilisée).

## Tester sur ton téléphone

1. Pousse sur GitHub (déjà fait ou à faire), puis ouvre l'URL Vercel du dépôt.
2. Sur Android/Chrome : ⋮ → **Ajouter à l'écran d'accueil** pour l'installer.
3. Ouvre l'appli, appuie sur **Commencer la leçon**. Pour l'audio, augmente le volume et utilise « Très lent » au début.
4. Si la voix allemande n'est pas détectée : Paramètres Android → Langues et saisie → voix/synthèse vocale, installe une voix **Deutsch (Deutschland)**. Sinon l'audio français fonctionne quand même.
5. **Réglages & sauvegarde** → **Exporter ma sauvegarde** de temps en temps.

## Prochaines étapes

- Ajouter les Jours 8–30 (A1 complet), puis A2 (31–75), B1 (76–135), B2 (136–200) dans des fichiers `data/*.js`.
- Générer facultativement des MP3 avec `edge-tts` pour une voix identique hors connexion (à expliquer quand tu veux).
