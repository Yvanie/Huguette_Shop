document.getElementById('subscribeForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Empêche l'envoi réel du formulaire

    const emailInput = document.getElementById('emailInput');
    const messageDisplay = document.getElementById('message');
    const email = emailInput.value;

    if (email) {
        // --- Ceci est une simulation de l'envoi de l'email ---
        
        // Ici, en réalité, vous enverriez l'email à un service (Mailchimp, SendGrid, votre propre serveur, etc.)
        // La simulation affiche un message de succès après 1 seconde

        messageDisplay.style.color = 'green';
        messageDisplay.textContent = "Merci de votre intérêt ! Nous vous notifierons à l'ouverture.";
        
        // Optionnel : Réinitialiser le champ après l'envoi
        setTimeout(() => {
            emailInput.value = '';
            messageDisplay.textContent = '';
        }, 3000); 

        // --------------------------------------------------------

    } else {
        messageDisplay.style.color = 'red';
        messageDisplay.textContent = "Veuillez entrer une adresse e-mail valide.";
    }
});