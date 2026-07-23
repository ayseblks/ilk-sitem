let gizliSayi;
let ustSinir;
let denemeSayisi = 0
const tahminKutusu = document.getElementById("tahmin");
const buton = document.getElementById("tahminEt");
const sonuc = document.getElementById("sonuc");
const yenidenOynaBtn = document.getElementById("yenidenOyna");
function yeniOyunBaslat() {
    const secilenZorluk = document.querySelector('input[name="zorluk"]:checked').value
    ustSinir = Number(secilenZorluk);
    gizliSayi = Math.floor(Math.random() * ustSinir) + 1;
    denemeSayisi = 0;
    sonuc.textContent = "";
    tahminKutusu.value = "";
    yenidenOynaBtn.style.display = "none";
}
yeniOyunBaslat();
buton.addEventListener("click", function() {
    const kullaniciTahmini = Number(tahminKutusu.value);
    denemeSayisi++;
    if (kullaniciTahmini === gizliSayi) {
        sonuc.textContent = "🎉 Tebrikler, " + denemeSayisi + ". denemede doğru bildin! Sayı " + gizliSayi + " idi.";
        sonuc.style.color = "green";
        yenidenOynaBtn.style.display = "inline-block";
    } else if (kullaniciTahmini > gizliSayi) {
        sonuc.textContent = "Daha küçük bir sayı dene ⬇️ (Deneme: " + denemeSayisi + ")";
        sonuc.style.color = "#470c56";
    } else {
        sonuc.textContent = "Daha büyük bir sayı dene ⬆️ (Deneme: " + denemeSayisi + ")";
        sonuc.style.color = "#470c56";
    }
});
yenidenOynaBtn.addEventListener("click", function() {
    yeniOyunBaslat();
});
tahminKutusu.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        buton.click();
    }
});