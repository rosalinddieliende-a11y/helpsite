(function() {
    // 1. Konfiguration in einem geschützten Scope (verhindert "redeclaration"-Fehler)
    const PUBLIC_KEY = "ergKJywn8FtY71UPb";  
    const SERVICE_ID = "service_xlaze0c";  
    const TEMPLATE_ID = "template_czwsaij";

    // EmailJS SDK initialisieren
    if (typeof emailjs !== 'undefined') {
        emailjs.init(PUBLIC_KEY);
    }

    // 2. Event-Listener für das Formular
    document.addEventListener("DOMContentLoaded", function() {
        const contactForm = document.querySelector(".contact-form");

        if (contactForm) {
            contactForm.addEventListener("submit", function(event) {
                event.preventDefault();

                const nameField = document.getElementById("name");
                const emailField = document.getElementById("email");
                const categoryField = document.getElementById("category");
                const messageField = document.getElementById("message");

                const templateParams = {
                    from_name: nameField ? nameField.value : "",
                    reply_to: emailField ? emailField.value : "",
                    category: categoryField ? categoryField.value : "",
                    message: messageField ? messageField.value : ""
                };

                emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
                    .then(function(response) {
                        console.log("Erfolgreich gesendet!", response.status, response.text);
                        alert("Vielen Dank! Deine Nachricht wurde erfolgreich versendet.");
                        contactForm.reset();
                    })
                    .catch(function(error) {
                        console.error("Fehler beim Senden:", error);
                        alert("Es gab ein Problem beim Senden deiner Nachricht.");
                    });
            });
        }
    });
})();