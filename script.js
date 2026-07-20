const proje1 = document.getElementById("proje1");
const proje2 = document.getElementById("proje2");
const aciklama = document.getElementById("projeAciklama");

 proje1.addEventListener("click", function() {
    aciklama.textContent = "HTML ve CSS ile yaptığım ilk kişisel sayfam, menü ve tasarım içeriyor.";
 });

 proje2.addEventListener("click", function() {
    aciklama.textContent = "Kullanıcıdan isim ve mesaj alıp JavaScript ile sayfada gösteren bir form projesi.";
 });