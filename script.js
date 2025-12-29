// Gestion du formulaire de contact dans index.html
const indexForm = document.querySelector("form");
if (indexForm && !indexForm.id) {
    indexForm.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Merci pour votre message ! Nous vous contacterons bientôt.");
    });
}

// Gestion du formulaire d'inscription dans contact.html
const inscriptionForm = document.getElementById("inscription-form");
if (inscriptionForm) {
    inscriptionForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Récupération des données
        const prenom = document.getElementById("prenom").value;
        const nom = document.getElementById("nom").value;
        const formation = document.getElementById("formation").value;
        
        // Message de confirmation personnalisé
        alert(`Merci ${prenom} ${nom} ! Votre candidature pour la formation "${formation}" a été envoyée avec succès. Notre équipe vous contactera très bientôt !`);
        
        // Réinitialiser le formulaire
        inscriptionForm.reset();
    });
}