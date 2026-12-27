//*récupère les popover
const inputWord = document.querySelector(".popoverSection");
const endGameMsg = document.querySelector("#popoverEndGame");

//*récupère les formulaires pour validation
const popoverForm = document.querySelector("#popoverForm");
const letterForm = document.querySelector("#letterForm");

//*récupère le mot secret introduit
const hiddenWord = document.querySelector("#hiddenWord");

//*récupère l'affichage des lettres
const mot = document.querySelector("#mot");

//*récupère les lettres introduites une à une
const letter = document.querySelector("#responseLetter");

//*récupère éléments d'interface du jeu dynamique
const warning = document.querySelector("#warning");
const headerGame = document.querySelector("#header-game");
const jeu = document.querySelector("#jeu");
let usedLetters = document.querySelector("#usedLetters");
const boutonPop = document.querySelector("#sendWord");
const boutonTete = document.querySelector("#hiddenWordBouton");
const titleEndGame = document.querySelector("#titleEndGame");
const textEndGame = document.querySelector("#textEndGame");
const rejouer = document.querySelector("#endGameBouton");

//*récupère les parties du pendu
const pendu = document.querySelectorAll(".part");

//*variables vides en début de jeu
let motSecret = "";
let erreurs = 0;
let lettresUse = [];
let tours = 0;

//*ajouter le mot caché + cacher le popover et le bouton de départ pour éviter de le modifier et le voir.
jeu.hidden = true;
popoverForm.addEventListener("submit", (event) => {
	event.preventDefault();
	motSecret = hiddenWord.value
		.trim()
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "");
	hiddenWord.value = "";
	console.log(motSecret);
	inputWord.hidePopover();
	headerGame.hidden = true;
	jeu.hidden = false;
	mot.value = "_".repeat(motSecret.length);
});

//*jeu du pendu
letterForm.addEventListener("submit", (event) => {
	event.preventDefault();

	//*change le lettres en lower case et ignore si la lettre est vide.
	let proposition = letter.value
		.trim()
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "");
	if (!proposition) {
		return;
	}
	//*vérifie les doublons et n'inclus pas le doublon dans la liste de lettres déjà proposées
	if (lettresUse.includes(proposition)) {
		warning.hidden = false;
		warning.innerText = `Attention, vous avez déjà utilisé cette lettre : ${letter.value}`;
		letter.value = "";
		return;
	}
	//*on insère la lettre après vérification et on affiche les lettres déjà utilisées
	warning.hidden = true;
	lettresUse.push(proposition);
	usedLetters.innerText = `Lettres déjà utilisées : ${lettresUse}`;
	tours++;

	//*on vérifie que le mot secret contient la lettre
	if (motSecret.includes(proposition)) {
		console.log(lettresUse);
		let temp = "";

		//* on parcourt le mot secret pour voir si chaque lettre a déjà été donnée ou pas afin de l'afficher
		for (let i = 0; i < motSecret.length; i++) {
			if (lettresUse.includes(motSecret[i])) {
				temp += motSecret[i];
			} else {
				temp += "_";
			}
		}
		mot.value = temp;

		//*message de victoire
		if (mot.value === motSecret) {
			titleEndGame.innerText = `Félicitations !`;
			textEndGame.innerText = `Tu as gagné la partie en ${tours} tours, bravo !`;
			endGameMsg.showPopover();
		}
	} else {
		//*logique des erreurs et message de partie perdue
		pendu[erreurs].hidden = false;
		erreurs++;
		if (erreurs === 10) {
			titleEndGame.innerText = `GAME OVER !`;
			textEndGame.innerText = `Tu as perdu la partie, dommage !`;
			endGameMsg.showPopover();
		}
	}

	//*on remet la valeur de l'input de la lettre vide à la fin de toutes les vérifications
	letter.value = "";
});

//*on relance la page pour rejouer lors du click du bouton du popover de fin de partie, via click ou touche enter
rejouer.addEventListener("click", () => {
	window.location.reload();
});

