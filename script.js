
// Saytdagi menyu havolalarini topib olamiz
const menuLinks = document.querySelectorAll("nav a");

// Menyu havolalari bosilganda ishlaydigan kod
menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // Barcha menyulardan active klassini olib tashlaymiz
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Bosilgan menyuga active klassini qo'shamiz
        this.classList.add("active");

    });

});


// Sahifadagi bo'limlarni topib olamiz
const sections = document.querySelectorAll("section");

// Sahifa ochilganda bo'limlarga animatsiya qo'shamiz
window.addEventListener("load", function() {

    sections.forEach(function(section, index) {

        section.style.opacity = "0";

        setTimeout(function() {

            section.style.transition = "opacity 0.8s ease";
            section.style.opacity = "1";

        }, index * 150);

    });

});


// Konsolda sayt ishga tushganini tekshiramiz
console.log("DEVELOPERS COLLEGE sayti ishga tushdi!");

/* Bosilgan menyu havolasining ko'rinishi */
nav a.active {
    color: #3676B8;
    border-bottom: 2px solid #3676B8;
    padding-bottom: 5px;
}
