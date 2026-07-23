const projeler = [
    { isim: "🌐 İlk web sayfam", aciklama: "HTML ve CSS ile yaptığım ilk kişisel sayfam, menü ve tasarım içeriyor." },
    { isim: "📝 Etkileşimli form", aciklama: "Kullanıcıdan isim ve mesaj alıp JavaScript ile sayfada gösteren bir form projesi." },
    { isim: "🎨 3 sayfalık kişisel site", aciklama: "Ana Sayfa, Hakkımda ve Projelerim sayfalarından oluşan, GitHub'da yayında olan ilk büyük projem." },
    { isim: "🎯 Sayı Tahmin Oyunu", aciklama: "JavaScript ile yaptığım, zorluk seviyesiseçilebilen interaktif bir sayı tahmin oyunu.", link: "oyun.html"}
];
const liste = document.getElementById("projeListesi");
const aciklama = document.getElementById("projeAciklama");
for (let i = 0; i <projeler.length; i++) {
   const li = document.createElement("li");
   li.textContent = projeler[i].isim;
   li.style.cursor = "pointer";
   li.addEventListener("click", function() {
      aciklama.textContent = projeler[i].aciklama;
      if (projeler[i].link) {
         aciklama.innerHTML += ' <a href="' + projeler[i].link + '" style="color: #8a2be2; font-weight: bold;">Oyunu Dene →</a>';
      }
   });
   liste.appendChild(li);
}