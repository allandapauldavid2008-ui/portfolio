// =====================================
// 1. IDENTIFIER LA PAGE ACTUELLE
// =====================================

let pageActuelle = window.location.pathname.split("/").pop();

if (pageActuelle === "") {
    pageActuelle = "index.html";
}


// =====================================
// 2. MENU ACTIF AUTOMATIQUEMENT
// =====================================

let liens = document.querySelectorAll(".navigation a");

liens.forEach(function(lien) {

    if (lien.getAttribute("href") === pageActuelle) {
        lien.classList.add("active");
    } else {
        lien.classList.remove("active");
    }

});


// =====================================
// 3. MESSAGE DE BIENVENUE
// =====================================

console.log("Bienvenue sur mon portfolio !");


// =====================================
// 4. ANIMATION DES TEXTES
// =====================================

let elements = document.querySelectorAll(
    ".hero h1, .hero h2, .hero p, .hero .button"
);

elements.forEach(function(element, index) {

    element.style.opacity = "0";

    element.style.transform = "translateY(20px)";

    element.style.transition = "all 0.7s ease";

    setTimeout(function() {

        element.style.opacity = "1";

        element.style.transform = "translateY(0)";

    }, 200 * index);

});


// =====================================
// 5. BOUTON RETOUR EN HAUT
// =====================================

let boutonHaut = document.createElement("button");

boutonHaut.textContent = "↑";

boutonHaut.id = "backToTop";

document.body.appendChild(boutonHaut);

boutonHaut.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// 6. AFFICHER LE BOUTON AU SCROLL
// =====================================

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        boutonHaut.style.display = "block";
    } else {
        boutonHaut.style.display = "none";
    }

});


// =====================================
// 7. ANIMATION DES ÉLÉMENTS VISIBLES
// =====================================

let observateur = new IntersectionObserver(function(entrees) {

    entrees.forEach(function(entree) {

        if (entree.isIntersecting) {

            entree.target.classList.add("visible");

        }

    });

});

document.querySelectorAll(".description").forEach(function(element) {

    observateur.observe(element);

});


// =====================================
// 8. EFFET DE FRAPPE SUR LE TITRE
// =====================================

let titre = document.querySelector(".hero h2");

if (titre && pageActuelle === "index.html") {

    let texte = titre.textContent;

    titre.textContent = "";

    let position = 0;

    function ecrireTitre() {

        if (position < texte.length) {

            titre.textContent += texte.charAt(position);

            position++;

            setTimeout(ecrireTitre, 60);

        }

    }

    ecrireTitre();

}