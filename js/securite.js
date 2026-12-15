const formulaire = document.getElementById("formulaire");
const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function (event) {

    // Confidentialité : empêcher l'envoi des données
    event.preventDefault();

    // Récupération des informations
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Vérification du nom
    if (nom.length < 2 || nom.length > 80) {
        confirmation.textContent = "Veuillez saisir un nom valide.";
        return;
    }

    // Vérification du format de l'adresse email
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatEmail.test(email)) {
        confirmation.textContent = "Adresse email invalide.";
        return;
    }

    // Vérification du message
    if (message.length < 10 || message.length > 1000) {
        confirmation.textContent =
            "Le message doit contenir entre 10 et 1000 caractères.";
        return;
    }

    // Confirmation sans afficher les données personnelles
    confirmation.textContent =
        "Formulaire validé. Aucune donnée n'a été envoyée.";

    // Effacement des informations du formulaire
    formulaire.reset();
});
