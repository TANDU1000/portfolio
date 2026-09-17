
// =========================================================
// 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
// =========================================================

// On récupère l'icône du menu mobile.
const menuIcon = document.querySelector(".menu-icon");

// On récupère la barre de navigation.
const navbar = document.querySelector(".navbar");

// On récupère tous les liens du menu.
const navLinks = document.querySelectorAll(".navbar a");

// On récupère le formulaire.
const contactForm = document.querySelector("#contact-form");


// =========================================================
// 2. OUVRIR ET FERMER LE MENU MOBILE
// =========================================================

menuIcon.addEventListener("click", function() {

    // Ajoute ou retire la classe "active".
    navbar.classList.toggle("active");

});


// =========================================================
// 3. FERMER LE MENU APRÈS UN CLIC
// =========================================================

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Ferme le menu mobile.
        navbar.classList.remove("active");

    });

});


// =========================================================
// 4. FERMER LE MENU AU REDIMENSIONNEMENT
// =========================================================

window.addEventListener("resize", function() {

    // Si l'écran dépasse 700px,
    // on ferme le menu mobile.
    if (window.innerWidth > 700) {

        navbar.classList.remove("active");

    }

});


// =========================================================
// 5. GESTION DU FORMULAIRE
// =========================================================

contactForm.addEventListener("submit", function(event) {

    // Empêche le rechargement de la page.
    event.preventDefault();


    // Récupération des valeurs.
    const nom = document.querySelector("#nom").value.trim();
    const email = document.querySelector("#email").value.trim();
    const sujet = document.querySelector("#sujet").value.trim();
    const message = document.querySelector("#message").value.trim();


    // =====================================================
    // 6. VÉRIFICATION DES CHAMPS
    // =====================================================

    if (
        nom === "" ||
        email === "" ||
        sujet === "" ||
        message === ""
    ) {

        alert("Veuillez remplir tous les champs du formulaire.");

        return;
    }


    // =====================================================
    // 7. MESSAGE DE CONFIRMATION
    // =====================================================

    alert(
        "Merci " + nom +
        " ! Votre message a bien été préparé."
    );


    // =====================================================
    // 8. RÉINITIALISATION DU FORMULAIRE
    // =====================================================

    contactForm.reset();

});


// =========================================================
// 9. MESSAGE DANS LA CONSOLE
// =========================================================

console.log("Page Contact de Jeancy Tandu chargée avec succès !");

