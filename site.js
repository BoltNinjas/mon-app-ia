var essaisRestants = 5;

async function envoyerMessage() {
  var champ = document.getElementById("champMessage");
  var zoneChat = document.getElementById("zoneChat");
  var message = champ.value.trim();

  if (message === "") return;

  // Vérifier s'il reste des essais gratuits
  if (essaisRestants <= 0) {
    afficherPaywall();
    return;
  }

  // 1. Afficher le message de l'utilisateur
  zoneChat.innerHTML += "<div style='background: #0071e3; color: white; padding: 12px 16px; border-radius: 16px; max-width: 80%; align-self: flex-end; line-height: 1.5;'>" + message + "</div>";
  champ.value = "";
  zoneChat.scrollTop = zoneChat.scrollHeight;

  // 2. Afficher un message d'attente
  var idAttente = "attente-" + Date.now();
  zoneChat.innerHTML += "<div id='" + idAttente + "' style='background: #f2f2f7; color: #86868b; padding: 12px 16px; border-radius: 16px; max-width: 80%; align-self: flex-start;'>Réflexion en cours...</div>";
  zoneChat.scrollTop = zoneChat.scrollHeight;

  try {
    // 3. Appeler ton serveur caché (/api/chat)
    var reponse = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message })
    });

    var donnees = await reponse.json();
    document.getElementById(idAttente).remove();

    // 4. Afficher la réponse de l'IA
    zoneChat.innerHTML += "<div style='background: #f2f2f7; color: #1d1d1f; padding: 12px 16px; border-radius: 16px; max-width: 80%; align-self: flex-start; line-height: 1.5; white-space: pre-wrap;'>" + donnees.reponseIA + "</div>";

    // 5. Mettre à jour le compteur d'essais gratuits
    essaisRestants = essaisRestants - 1;
    document.getElementById("compteurBadge").innerText = essaisRestants + " essai(s) gratuit(s) restant(s)";

    if (essaisRestants <= 0) {
      afficherPaywall();
    }

  } catch (erreur) {
    document.getElementById(idAttente).innerText = "Erreur de connexion avec le serveur.";
  }

  zoneChat.scrollTop = zoneChat.scrollHeight;
}

function afficherPaywall() {
  document.getElementById("zoneSaisie").style.display = "none";
  document.getElementById("boitePaywall").style.display = "block";
}
