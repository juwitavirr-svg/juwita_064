// ambil data keranjang
let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

// tambah produk
function tambahKeKeranjang(nama, harga, gambar) {
    const index = keranjang.findIndex(item => item.nama === nama);

    if (index !== -1) {
        keranjang[index].jumlah += 1;
    } else {
        keranjang.push({
            nama: nama,
            harga: parseInt(harga),
            gambar: gambar,
            jumlah: 1
        });
    }

    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    updateCartCount();
    alert(nama + " ditambahkan ke keranjang");
}

// update jumlah badge
function updateCartCount() {
    const cartCount = document.querySelector(".cart-count");

    if (cartCount) {
        const totalItem = keranjang.reduce((total, item) => total + item.jumlah, 0);
        cartCount.textContent = totalItem;
    }
}

// tampilkan keranjang

function tampilkanKeranjang() {
    const container = document.getElementById("keranjang-container");
    const totalHarga = document.getElementById("total-harga");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    if (keranjang.length === 0) {
        container.innerHTML = "<p>Keranjang masih kosong</p>";
        totalHarga.innerHTML = "Total: Rp 0";
        return;
    }

    keranjang.forEach((item, index) => {
        total += item.harga * item.jumlah;

        container.innerHTML += `
            <div class="item-keranjang">
                
                <img src="${item.gambar}" alt="${item.nama}">

                <div class="detail-item">
                    <h3>${item.nama}</h3>
                    <p>Rp ${item.harga.toLocaleString()}</p>
                </div>

                <div class="jumlah-box">
                    <button onclick="kurangItem(${index})">-</button>
                    <span>${item.jumlah}</span>
                    <button onclick="tambahItem(${index})">+</button>
                </div>
                

                <button class="hapus-btn" onclick="hapusItem(${index})">
                    ✕
                </button>

            </div>
        `;
    });

    totalHarga.innerHTML = `Total: Rp ${total.toLocaleString()}`;
}
function tambahItem(index) {
    keranjang[index].jumlah += 1;
    localStorage.setItem("keranjang", JSON.stringify(keranjang));
    tampilkanKeranjang();
    updateCartCount();
}

function kurangItem(index) {
    if (keranjang[index].jumlah > 1) {
        keranjang[index].jumlah -= 1;
    } else {
        keranjang.splice(index, 1);
    }

    localStorage.setItem("keranjang", JSON.stringify(keranjang));
    tampilkanKeranjang();
    updateCartCount();
}
// hapus item
function hapusItem(index) {
    keranjang.splice(index, 1);

    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    tampilkanKeranjang();
    updateCartCount();
}

updateCartCount();
tampilkanKeranjang();