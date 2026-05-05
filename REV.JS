let ratingDipilih = 0;

/* pilih rating */
function pilihBintang(jumlah) {
    ratingDipilih = jumlah;

    for (let i = 1; i <= 5; i++) {
        document.getElementById("star" + i).classList.remove("aktif");
    }

    for (let i = 1; i <= jumlah; i++) {
        document.getElementById("star" + i).classList.add("aktif");
    }
}

/* tambah review */
function tambahReview() {
    const nama = document.getElementById("namaReview").value.trim();
    const komentar = document.getElementById("komentarReview").value.trim();
    const gambar = document.getElementById("gambarReview").files[0];

    if (!nama || !komentar || ratingDipilih === 0) {
        alert("Lengkapi data review");
        return;
    }

    const container = document.getElementById("review-container");
    const card = document.createElement("div");
    card.classList.add("review-card");

    let bintang = "";
    for (let i = 0; i < ratingDipilih; i++) {
        bintang += "★";
    }

    function buatReview(gambarSrc) {
        card.innerHTML = `
            <div class="menu-review">
                <button class="titik-btn" onclick="toggleMenu(this)">⋮</button>

                <div class="dropdown-review">
                    <button onclick="hapusReview(this)">Hapus</button>
                </div>
            </div>

            <img src="${gambarSrc}" alt="Customer">
            <h3>${nama}</h3>
            <p class="stars">${bintang}</p>
            <p>"${komentar}"</p>
        `;

        container.appendChild(card);
        resetForm();
    }

    if (gambar) {
        const reader = new FileReader();

        reader.onload = function(e) {
            buatReview(e.target.result);
        };

        reader.readAsDataURL(gambar);

    } else {
        buatReview("img/default-user.jpg");
    }
}

/* buka menu titik tiga */
function toggleMenu(button) {
    const menu = button.nextElementSibling;

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

/* hapus review dengan password admin */
function hapusReview(button) {
    const password = prompt("Masukkan password admin");

    if (password === "juju123") {
        const card = button.closest(".review-card");
        card.remove();
        alert("Review berhasil dihapus");
    } else {
        alert("Password salah");
    }
}

/* reset form */
function resetForm() {
    document.getElementById("namaReview").value = "";
    document.getElementById("komentarReview").value = "";
    document.getElementById("gambarReview").value = "";

    ratingDipilih = 0;

    for (let i = 1; i <= 5; i++) {
        document.getElementById("star" + i).classList.remove("aktif");
    }
}