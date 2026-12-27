# Cap’Alouettes

Site de l’association de course à pied et de marche de Benet, en Vendée.

## Présentation

Dans `app/club.ts`, l’adresse `###@cap-alouettes.fr` indique le mode démonstration. Le formulaire reste visible, le bouton d’envoi est désactivé et les champs ne sont transmis à personne. Le téléphone et le lien Facebook restent utilisables. Le fil Facebook se charge après activation par le visiteur.

Pour activer l’envoi, remplacer l’adresse de démonstration par celle du club. Cette adresse sera visible dans la page. [FormSubmit](https://formsubmit.co/help) demande de la confirmer au premier envoi et conserve les messages pendant 30 jours. L’objet reçu est « Contact depuis le site ». Le site fonctionne sans base de données.

## Référencement

Le [sitemap XML](https://guillaumealem.github.io/cap-alouettes/sitemap.xml) contient les pages publiques du club et les images principales de l’accueil. Mettre à jour `public/sitemap.xml` lors de l’ajout ou du retrait d’une page. Les sections de la page d’accueil partagent la même URL.

Pour le signaler à Google, utiliser la rubrique **Sitemaps** de la [Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fguillaumealem.github.io%2Fcap-alouettes%2F). Sur GitHub Pages, ce projet est hébergé dans un sous-dossier et ne contrôle pas le fichier `robots.txt` à la racine du domaine.

## Développement

Utiliser Node.js 22.13 ou une version ultérieure compatible.

```sh
npm ci
npm run dev
```

Ouvrir [le site local](http://127.0.0.1:5173/). Pour vérifier la version statique, lancer `npm run build` puis `npm start`. Le dossier `dist/` peut être hébergé dans un sous-dossier ou à la racine d’un domaine.

Les composants et les styles sont dans `app/`. Les photos, le logo, les polices et les [crédits](public/credits.html) sont dans `public/`.
