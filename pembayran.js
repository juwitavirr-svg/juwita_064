// ============================================================
// pembayaran.js - Mengatur halaman pembayaran dan struk
// ============================================================
// mengambil data keranjang dari localStorage
function ambilKeranjang() {
  var data = localStorage.getItem('keranjang');

  if (data) {
    return JSON.parse(data);
  }

  return [];
}
// Menyimpan metode yang dipilih
var metodeDipilih = '';

// --- FUNGSI: Tampilkan ringkasan pesanan di halaman pembayaran ---
function tampilkanRingkasan() {
  var ringkasanIsi = document.getElementById('ringkasan-isi');
  var ringkasanTotal = document.getElementById('ringkasan-total');

  // Kalau elemen tidak ada, berarti bukan halaman pembayaran
  if (!ringkasanIsi) return;

  var keranjang = ambilKeranjang();
  var total = 0;
  var html = '';

  for (var i = 0; i < keranjang.length; i++) {
    var item = keranjang[i];
    var subtotal = item.harga * item.jumlah;
    total = total + subtotal;

    html += '<div class="ringkasan-baris">';
    html += '  <span>' + item.nama + ' x' + item.jumlah + '</span>';
    html += '  <span>Rp ' + subtotal.toLocaleString('id-ID') + '</span>';
    html += '</div>';
  }

  if (keranjang.length === 0) {
    html = '<p style="color:#999; font-size:14px;">Keranjang kosong.</p>';
  }

  ringkasanIsi.innerHTML = html;
  ringkasanTotal.innerHTML = 'Total: <span>Rp ' + total.toLocaleString('id-ID') + '</span>';
}

// --- FUNGSI: Pilih metode pembayaran ---
function pilihMetode(nama, idCard) {
  metodeDipilih = nama;

  // Hapus class aktif dari semua kartu
  var semuaKartu = document.querySelectorAll('.metode-card');
  for (var i = 0; i < semuaKartu.length; i++) {
    semuaKartu[i].classList.remove('aktif');
  }

  // Tandai kartu yang dipilih
  document.getElementById(idCard).classList.add('aktif');

  // Sembunyikan semua detail metode
  var semuaDetail = document.querySelectorAll('.detail-metode');
  for (var j = 0; j < semuaDetail.length; j++) {
    semuaDetail[j].style.display = 'none';
  }

  // Tampilkan detail metode yang dipilih
  if (nama === 'Transfer Bank') {
    document.getElementById('detail-transfer').style.display = 'block';
  } else if (nama === 'Dompet Digital') {
    document.getElementById('detail-dompet').style.display = 'block';
  } else if (nama === 'Bayar di Tempat') {
    document.getElementById('detail-cod').style.display = 'block';
  } else if (nama === 'Kartu Kredit/Debit') {
    document.getElementById('detail-kartu').style.display = 'block';
  }
}

// --- FUNGSI: Format nomor kartu otomatis (spasi tiap 4 digit) ---
function formatKartu(input) {
  var val = input.value.replace(/\D/g, ''); // Hapus non-angka
  var hasil = '';
  for (var i = 0; i < val.length; i++) {
    if (i > 0 && i % 4 === 0) hasil += ' ';
    hasil += val[i];
  }
  input.value = hasil;
}

// --- FUNGSI: Lanjut ke langkah 2 ---
function lanjutKeLangkah2() {
  var nama = document.getElementById('input-nama').value.trim();
  var hp = document.getElementById('input-hp').value.trim();

  // Validasi: nama dan HP wajib diisi
  if (nama === '') {
    alert('Nama lengkap wajib diisi!');
    return;
  }
  if (hp === '') {
    alert('Nomor HP wajib diisi!');
    return;
  }

  // Sembunyikan langkah 1, tampilkan langkah 2
  document.getElementById('langkah-1').style.display = 'none';
  document.getElementById('langkah-2').style.display = 'block';
}

// --- FUNGSI: Kembali ke langkah 1 ---
function kembaliKeLangkah1() {
  document.getElementById('langkah-2').style.display = 'none';
  document.getElementById('langkah-1').style.display = 'block';
}

// --- FUNGSI: Proses pembayaran & pindah ke halaman sukses ---
function prosesPembayaran() {
  // Validasi metode dipilih
  if (metodeDipilih === '') {
    alert('Pilih metode pembayaran terlebih dahulu!');
    return;
  }

  // Validasi kartu kredit kalau dipilih
  if (metodeDipilih === 'Kartu Kredit/Debit') {
    var noKartu = document.getElementById('input-kartu').value.trim();
    var namaKartu = document.getElementById('input-nama-kartu').value.trim();
    var exp = document.getElementById('input-exp').value.trim();
    var cvv = document.getElementById('input-cvv').value.trim();
    if (!noKartu || !namaKartu || !exp || !cvv) {
      alert('Lengkapi data kartu kredit/debit kamu!');
      return;
    }
  }

  // Ambil data pemesan
  var nama = document.getElementById('input-nama').value.trim();
  var hp = document.getElementById('input-hp').value.trim();
  var catatan = document.getElementById('input-catatan').value.trim() || '-';

  // Simpan data pesanan ke localStorage untuk ditampilkan di halaman sukses
  var keranjang = ambilKeranjang();
  var total = 0;
  for (var i = 0; i < keranjang.length; i++) {
    total += keranjang[i].harga * keranjang[i].jumlah;
  }

  // Buat kode pesanan acak
  var kodePesanan = 'MC-' + Math.floor(Math.random() * 90000 + 10000);

  var dataPesanan = {
    nama: nama,
    hp: hp,
    catatan: catatan,
    metode: metodeDipilih,
    keranjang: keranjang,
    total: total,
    kode: kodePesanan,
    tanggal: new Date().toLocaleString('id-ID')
  };

  // Simpan ke localStorage
  localStorage.setItem('pesanan_terakhir', JSON.stringify(dataPesanan));

  // Kosongkan keranjang setelah bayar
  localStorage.removeItem('keranjang');

  // Pindah ke halaman sukses
  window.location.href = 'sukses.html';
}

// --- FUNGSI: Tampilkan struk di halaman sukses.html ---
function tampilkanStruk() {
  var struk = document.getElementById('struk');
  if (!struk) return; // Bukan halaman sukses

  var data = localStorage.getItem('pesanan_terakhir');
  if (!data) {
    window.location.href = 'index.html'; // Kalau tidak ada data, kembali ke home
    return;
  }

  var pesanan = JSON.parse(data);

  // Isi data struk
  document.getElementById('struk-tanggal').textContent = pesanan.tanggal;
  document.getElementById('struk-kode').textContent = 'Kode Pesanan: ' + pesanan.kode;
  document.getElementById('struk-nama').textContent = pesanan.nama;
  document.getElementById('struk-hp').textContent = pesanan.hp;
  document.getElementById('struk-catatan').textContent = pesanan.catatan;
  document.getElementById('struk-metode').textContent = pesanan.metode;

  // Isi item pesanan
  var itemHtml = '';
  for (var i = 0; i < pesanan.keranjang.length; i++) {
    var item = pesanan.keranjang[i];
    var subtotal = item.harga * item.jumlah;
    itemHtml += '<div class="struk-baris">';
    itemHtml += '  <span>' + item.nama + ' x' + item.jumlah + '</span>';
    itemHtml += '  <span>Rp ' + subtotal.toLocaleString('id-ID') + '</span>';
    itemHtml += '</div>';
  }
  document.getElementById('struk-item').innerHTML = itemHtml;

  // Total
  document.getElementById('struk-total').innerHTML =
    '<strong>TOTAL: Rp ' + pesanan.total.toLocaleString('id-ID') + '</strong>';
}
function cetakStruk() {
    const popup = document.getElementById("struk-cetak");

    if (!popup) return;

    const data = JSON.parse(localStorage.getItem("pesanan_terakhir"));

    if (!data) return;

    document.getElementById("cetak-tanggal").textContent = data.tanggal;
    document.getElementById("cetak-kode").textContent = data.kode;

    let itemHTML = "";
    let total = 0;

    for (let i = 0; i < data.keranjang.length; i++) {
        let item = data.keranjang[i];
        let subtotal = item.harga * item.jumlah;
        total += subtotal;

        itemHTML += `
            <div class="cetak-baris">
                <span>${item.nama} x${item.jumlah}</span>
                <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
            </div>
        `;
    }

    document.getElementById("cetak-item").innerHTML = itemHTML;
    document.getElementById("cetak-total").innerHTML =
        "TOTAL: Rp " + total.toLocaleString('id-ID');

    popup.style.display = "flex";
}

function cetakStruk() {
    const popup = document.getElementById("struk-cetak");

    if (!popup) return;

    const data = JSON.parse(localStorage.getItem("pesanan_terakhir"));

    if (!data) return;

    document.getElementById("cetak-tanggal").textContent = data.tanggal;
    document.getElementById("cetak-kode").textContent = data.kode;

    let itemHTML = "";
    let total = 0;

    for (let i = 0; i < data.keranjang.length; i++) {
        let item = data.keranjang[i];
        let subtotal = item.harga * item.jumlah;
        total += subtotal;

        itemHTML += `
            <div class="cetak-baris">
                <span>${item.nama} x${item.jumlah}</span>
                <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
            </div>
        `;
    }

    document.getElementById("cetak-item").innerHTML = itemHTML;
    document.getElementById("cetak-total").innerHTML =
        "TOTAL: Rp " + total.toLocaleString('id-ID');

    popup.style.display = "flex";
}

function tutupStruk() {
    document.getElementById("struk-cetak").style.display = "none";
}
// --- Jalankan fungsi sesuai halaman yang sedang dibuka ---
tampilkanRingkasan();
tampilkanStruk();

