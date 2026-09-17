
// =========================================================
// 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
// =========================================================

// On récupère l'icône du menu mobile.
const menuIcon = document.querySelector(".menu-icon");

// On récupère la barre de navigation.
const navbar = document.querySelector(".navbar");

// On récupère tous les liens du menu.
const navLinks = document.querySelectorAll(".navbar a");


// =========================================================
// 2. OUVRIR ET FERMER LE MENU MOBILE
// =========================================================

// On ajoute un événement "click" sur l'icône du menu.
menuIcon.addEventListener("click", function() {

    // Ajoute ou retire la classe "active" du menu.
    navbar.classList.toggle("active");

});


// =========================================================
// 3. FERMER LE MENU APRÈS UN CLIC
// =========================================================

// On parcourt tous les liens du menu.
navLinks.forEach(function(link) {

    // On ajoute un événement "click" sur chaque lien.
    link.addEventListener("click", function() {

        // Ferme le menu mobile.
        navbar.classList.remove("active");

    });

});


// =========================================================
// 4. FERMER LE MENU APRÈS UN REDIMENSIONNEMENT
// =========================================================

window.addEventListener("resize", function() {

    // Si l'écran devient supérieur à 700px,
    // on ferme le menu mobile.
    if (window.innerWidth > 700) {

        navbar.classList.remove("active");

    }

});


// =========================================================
// 5. MESSAGE DE TEST
// =========================================================

console.log("Page Compétences de Jeancy Tandu chargée avec succès!");
