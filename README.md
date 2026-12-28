    # Cap’Alouettes

Site de l’association de course à pied et de marche de Benet, en Vendée.

## Présentation

Dans `app/club.ts`, l’adresse `###@cap-alouettes.fr` indique le mode démonstration. Le formulaire reste visible, le bouton d’envoi est désactivé et les champs ne sont transmis à personne. Le téléphone et le lien Facebook restent utilisables. Le fil Facebook se charge après activation par le visiteur.

Pour activer l’envoi, remplacer l’adresse de démonstration par celle du club. Cette adresse sera visible dans la page. [FormSubmit](https://formsubmit.co/help) demande de la confirmer au premier envoi et conserve les messages pendant 30 jours. L’objet reçu est « Contact depuis le site ». Le site fonctionne sans base de données.

## Référencement

Le [sitemap XML](https://guillaumealem.github.io/cap-alouettes/sitemap.xml) contient les pages publiques du club et les images principales de l’accueil. Mettre à jour `public/sitemap.xml` lors de l’ajout ou du retrait d’une page. Les sections de la page d’accueil partagent la même URL.

Pour le signaler à Google, utiliser la rubrique **Sitemaps** de la [Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fguillaumealem.github.io%2Fcap-alouettes%2F). Sur GitHub Pages, ce projet est hébergé dans un sous-dossier et ne contrôle pas le fichier `robots.txt` à la racine du domaine.

## Développement

Pour installer les dépendances, utiliser `npm ci` avec Node.js 22.13 ou une version ultérieure compatible. Si le terminal utilise encore Node.js 18, lancer cette commande d’installation à la place pour que Vite dispose de ses composants natifs.

```sh
npx --yes --package=node@22.24.0 -- npm ci
```

Le projet inclut sa propre version de Node.js pour les scripts npm. Pour démarrer le site après installation, lancer simplement

```sh
npm run dev
```

Ouvrir [le site local](http://127.0.0.1:5173/). Si le port 5173 est occupé, Vite affiche l’adresse du prochain port disponible. Pour arrêter le serveur, appuyer sur `Ctrl+C`.

Pour vérifier la version statique, lancer `npm run build` puis `npm start`. Le dossier `dist/` peut être hébergé dans un sous-dossier ou à la racine d’un domaine.

Les composants et les styles sont dans `app/`. Les photos, le logo, les polices et les [crédits](public/credits.html) sont dans `public/`.

## Ressources du site

`sources/` conserve les originaux. Seul `dist/` est publié. Les conversions sont effectuées une fois lors du remplacement d’une ressource. Ni Vite ni GitHub Actions ne les relancent.

- Le logo SVG contient deux tracés optimisés avec Potrace et SVGO. Conserver le groupe `club`, la couleur `currentColor` des lettres et le rouge `#ae0b14`. L’en-tête et le pied de page partagent ce fichier.
- Les photos sont dérivées du JPEG de 1 920 × 1 440 px. Le noir et blanc reprend la luminance du filtre CSS et son contraste de 1,05. Le thème sombre atténue la même image sur un fond gris foncé.
- Jusqu’à 875 px, les fichiers AVIF de 480 et 720 px gardent le format 4:3. Sur ordinateur, les fichiers de 560, 704 et 960 px partent d’un carré de 1 440 px situé à 432 px du bord gauche. Ce découpage conserve le cadrage à 90 % et écarte les côtés invisibles. Les deux fichiers WebP servent de repli.
- DM Sans conserve ses caractères et les graisses de 400 à 1 000. Anton conserve les caractères français utilisés dans les titres. Les licences restent dans `public/fonts/`.

Après un remplacement, vérifier les chemins dans `public/sitemap.xml` et dans les composants. Tester `npm run build` puis `npm start` avec le cache vide. Avant toute autorisation Facebook, une seule photo du marais doit apparaître dans l’onglet Réseau, y compris après un changement de thème à taille de fenêtre constante.
