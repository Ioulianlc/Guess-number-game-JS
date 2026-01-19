// Mini jeu de devinette //

// L'utilisateur doit deviner un nombre entre 1 et 100. Le jeu donnera des indices pour aider l'utilisateur à trouver le bon nombre.
// Si le nombre à deviner est 52 et le joueur devine 16, on lui dit trop bas et inversement.
// Il y aura 10 essaies max , cas gagnant = félicitation, cas perdant = Dommage tu à pas réussi à trouver 'y'

let randomNr = Math.floor(Math.random() * 100 + 1);
let essai = 0;
// State management = gestion d'état sous la forme d'un booléen true / false
let gameOver = false;
let historique = [];

function getRandom() {
  // gardien
  if (gameOver === true) {
    return;
  }
  let user = document.getElementById("inputnumber").value;
  let message = document.getElementById("message");
  let guess = parseInt(user);
  if (isNaN(guess) || guess < 1 || guess > 100){
    message.textContent = " Veuillez mettre un nombre compris entre 1 et 100"
    return;
  }
  historique.push(guess);
  document.getElementById("historyDisplay").textContent =
    "Déja tenté " + historique;
  essai++;

  if (guess === randomNr) {
    gameOver = true;
    message.textContent = "Bravo ! Tu à trouver en " + essai + " essais.";
  } else if (essai === 10) {
    gameOver = true;
    message.textContent = "Perdu ! Le nombre à trouver était " + randomNr;
  } else {
    if (guess > randomNr) {
      message.textContent = "Trop grand ! (Essai" + essai + "/10)";
    } else if (guess < randomNr) {
      message.textContent = "Trop petit ! (Essai" + essai + "/10)";
    }
  }
}

function resetGame() {
  // 1. Remettre le compteur à zéro
  essai = 0;

  // 2. Rallumer l'interrupteur (pour qu'on puisse cliquer sur Valider)
  gameOver = false;

  //   reset historique

  historique = [];
  document.getElementById("historyDisplay").textContent = "";
  // 3. Effacer le message de victoire/défaite
  // (Astuce : mets une chaine de texte vide "")
  document.getElementById("message").textContent = "";

  // 4. Vider le champ de saisie (input)
  document.getElementById("inputnumber").value = "";

  randomNr = Math.floor(Math.random() * 100 + 1);
}

let input = document.getElementById("inputnumber");
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Empêche de recharger la page
        getRandom(); // Simule le clic sur Valider
    }
});