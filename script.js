// =========================================================
// 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
// =========================================================

// On récupère le bouton du menu mobile.
// Ce bouton contient l'icône "☰".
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

    // Si la classe n'existe pas :
    // elle est ajoutée.

    // Si elle existe déjà :
    // elle est supprimée.

    navbar.classList.toggle("active");
});


// =========================================================
// 3. FERMER LE MENU APRÈS AVOIR CLIQUÉ SUR UN LIEN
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
// 4. CHANGER LE LIEN ACTIF DU MENU
// =========================================================

// On parcourt tous les liens du menu.
navLinks.forEach(function(link) {

    // Lorsqu'on clique sur un lien...
    link.addEventListener("click", function() {

        // On retire la classe "active"
        // de tous les liens.
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });


        // On ajoute la classe "active"
        // uniquement au lien qui vient d'être cliqué.
        this.classList.add("active");
    });
});


// =========================================================
// 5. CHANGER LE LIEN ACTIF PENDANT LE DÉFILEMENT
// =========================================================

// On écoute le défilement de la page.
window.addEventListener("scroll", function() {

    // Récupère la position actuelle du défilement.
    const scrollPosition = window.scrollY;


    // Parcourt tous les liens du menu.
    navLinks.forEach(function(link) {

        // Récupère la section correspondant au lien.
        const section = document.querySelector(link.getAttribute("href"));


        // Vérifie que la section existe.
        if (section) {

            // Récupère la position de début de la section.
            const sectionTop = section.offsetTop - 150;

            // Récupère la position de fin de la section.
            const sectionBottom =
                sectionTop + section.offsetHeight;


            // Vérifie si l'utilisateur se trouve
            // actuellement dans cette section.
            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {

                // Retire "active" de tous les liens.
                navLinks.forEach(function(item) {
                    item.classList.remove("active");
                });


                // Ajoute "active" au lien correspondant
                // à la section actuelle.
                link.classList.add("active");
            }
        }
    });
});


// =========================================================
// 6. FERMER LE MENU SI ON REDIMENSIONNE LA FENÊTRE
// =========================================================

// On écoute le changement de taille de la fenêtre.
window.addEventListener("resize", function() {

    // Si la largeur de l'écran devient supérieure à 700px,
    // on considère qu'on est sur tablette ou ordinateur.
    if (window.innerWidth > 700) {

        // On ferme le menu mobile.
        navbar.classList.remove("active");
    }
});


// =========================================================
// 7. MESSAGE DANS LA CONSOLE
// =========================================================

// Ce message permet de vérifier que le JavaScript
// est correctement chargé par le navigateur.
console.log("Portfolio de Jeancy Tandu chargé avec succès !");