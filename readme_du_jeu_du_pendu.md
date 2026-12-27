# 🎯 Le Pendu du Web

Un jeu du Pendu interactif développé en JavaScript pur (manipulation du DOM), HTML5 sémantique et CSS3 modulaire. Le joueur choisit un mot secret via une fenêtre modale native et tente ensuite de le deviner lettre par lettre avant que le bonhomme ne soit entièrement dessiné.

![Aperçu du Jeu du Pendu](https://via.placeholder.com/800x400.png?text=Apercu+du+Jeu+du+Pendu)
*(Pense à remplacer ce lien par une vraie capture d'écran ou un GIF de ton jeu une fois ajouté dans ton dépôt !)*

---

## 📌 Présentation du Projet

Ce projet consiste à recréer le célèbre jeu du **Pendu** directement dans le navigateur, sans bibliothèque externe. Il met l'accent sur la manipulation dynamique du DOM, l'utilisation de l'API HTML native `popover` pour les boîtes de dialogue, ainsi qu'une architecture CSS découpée en plusieurs feuilles de style thématiques.

---

## 🚀 Fonctionnalités

- **Saisie sécurisée du mot secret** : Ouverture d'une fenêtre `popover` dédiée pour entrer le mot caché, qui disparaît ensuite de l'interface pour éviter toute triche.
- **Normalisation automatique des caractères** : Gestion intelligente des majuscules/minuscules et suppression automatique des accents (ex. `é` → `e`) grâce à `.normalize("NFD")`.
- **Contrôle des doublons** : Détection des lettres déjà jouées avec affichage d'un message d'avertissement sans pénaliser le joueur.
- **Suivi de la partie** : Affichage en temps réel des lettres déjà proposées et révélation progressive des lettres trouvées.
- **Dessin progressif en 10 étapes** : Apparition étape par étape de la potence (4 pièces) puis du bonhomme en brindilles (6 pièces) à chaque erreur.
- **Écran de fin de partie dynamique** : Popover bloquant (`popover="manual"`) affichant le résultat (Victoire avec compteur de tours ou Game Over) et un bouton **Rejouer**.

---

## 📁 Structure du Projet

```text
├── index.html          # Structure HTML sémantique et popovers natifs
├── pendu.js            # Logique du jeu et manipulation du DOM
├── img/
│   └── fond.png        # Image d'arrière-plan du jeu
└── CSS/
    ├── style.css       # Point d'entrée principal rassemblant les feuilles via @import
    ├── base.css        # Variables globales (:root), reset CSS et styles de base
    ├── header.css      # Mise en page de l'en-tête et du titre
    ├── bonhomme.css    # Construction et positionnement de la potence et du personnage
    ├── jeu.css         # Zone d'affichage du mot masqué et formulaire de proposition
    └── popover.css     # Styles, animations et arrière-plan des fenêtres popover
```

---

## 🛠️ Technologies Utilisées

* **HTML5** : Structure sémantique, formulaires accessibles et API native `popover` (`popovertarget`, `popover="manual"`).
* **CSS3** : Architecture modulaire (`@import`), variables CSS (`:root`), Flexbox, imbrication CSS native, pseudo-classes (`:popover-open`, `::backdrop`) et animations `@keyframes`.
* **JavaScript (ES6)** : Manipulation du DOM (`querySelector`, `querySelectorAll`, gestion de l'attribut `hidden`), écouteurs d'événements et traitement des chaînes de caractères (`normalize`, `replace`, `repeat`).

---

## 🎮 Comment Jouer ?

1. **Initialisation** : Clique sur le bouton **"Ajoute ton mot à trouver"** sur l'écran d'accueil.
2. **Mot secret** : Saisis un mot d'au moins 2 lettres dans la fenêtre qui s'ouvre et valide avec le bouton ou la touche **Entrée**.
3. **Recherche** : Le mot apparaît sous forme de tirets bas (`_`). Propose une lettre à la fois dans le champ prévu à cet effet.
4. **Validation** :
   * Si la lettre est dans le mot, elle s'affiche à toutes ses positions.
   * Si la lettre est absente, une nouvelle partie de la potence ou du bonhomme apparaît (10 erreurs maximum).
5. **Fin de partie** : Trouve toutes les lettres pour gagner, ou clique sur **"Rejouer"** dans la fenêtre de fin pour lancer une nouvelle manche.

---

## 📸 Captures d'écran

| Écran d'accueil & Mot secret | En cours de partie | Fin de partie |
| :---: | :---: | :---: |
| ![Accueil](https://via.placeholder.com/250x180.png?text=Accueil) | ![Jeu](https://via.placeholder.com/250x180.png?text=En+cours) | ![Fin](https://via.placeholder.com/250x180.png?text=Fin+de+partie) |

---

## 👤 Auteur & Crédits

* **Développé par** : Joaquin
* **Contexte** : Projet d'apprentissage en développement web Full Stack (HTML5, CSS3, JavaScript & manipulation du DOM).