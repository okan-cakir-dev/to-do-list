const giris = document.getElementById('veriGirisi');
const buton = document.getElementById('ekleButonu');
const liste = document.getElementById('liste');

verileriGetir();    

buton.addEventListener('click', gorevEkle);

giris.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        gorevEkle();
    }
});

function gorevEkle() {
    const yazi = giris.value;

    if (yazi === "") {
        alert("Lütfen bir görev yaz!");
        return;
    }

    const yeniLi = document.createElement('li');

    yeniLi.innerHTML = `
        <span onclick="tamamla(this)">${yazi}</span>
        <i class="fa-solid fa-trash sil-ikonu" onclick="sil(this)"></i>
    `;

    liste.appendChild(yeniLi);
    giris.value = "";

    verileriKaydet();
}

function tamamla(eleman) {
    eleman.classList.toggle('ciz');
    verileriKaydet();
}

function sil(eleman) {
    eleman.parentElement.remove(); 
    verileriKaydet();
}

function verileriKaydet() {
    localStorage.setItem("yapilacaklar", liste.innerHTML);
}

function verileriGetir() {
    if (localStorage.getItem("yapilacaklar")) {
        liste.innerHTML = localStorage.getItem("yapilacaklar");
    }
}