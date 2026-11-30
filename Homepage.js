// Menyimpan angka keranjang awal
let jumlahKeranjang = 2;

// Fungsi menambah barang ke keranjang
function tambahKeranjang(namaBarang) {
    jumlahKeranjang++;
    document.getElementById('badge-keranjang').innerText = jumlahKeranjang;
    alert(namaBarang + ' berhasil ditambahkan ke keranjang!');
}

// Fungsi menambah ke wishlist
function tambahWishlist() {
    alert('Produk ditambahkan ke Wishlist!');
}

// Fungsi mencari produk berdasarkan ketikan
function cariProduk() {
    const kataKunci = document.getElementById('input-cari-produk').value.toLowerCase();
    const semuaKartu = document.querySelectorAll('.kartu-produk');
    let ketemu = 0;

    semuaKartu.forEach(function(kartu) {
        const nama = kartu.querySelector('.nama-produk').innerText.toLowerCase();
        if (nama.includes(kataKunci)) {
            kartu.style.display = 'block';
            ketemu++;
        } else {
            kartu.style.display = 'none';
        }
    });

    document.getElementById('angka-hasil').innerText = ketemu;
}

// Fungsi menyaring produk berdasarkan kategori di sidebar kiri
function filterKategori(kategoriDipilih) {
    const semuaKartu = document.querySelectorAll('.kartu-produk');
    let ketemu = 0;

    semuaKartu.forEach(function(kartu) {
        const kategoriKartu = kartu.getAttribute('data-kategori');
        if (kategoriDipilih === 'all' || kategoriKartu === kategoriDipilih) {
            kartu.style.display = 'block';
            ketemu++;
        } else {
            kartu.style.display = 'none';
        }
    });

    document.getElementById('angka-hasil').innerText = ketemu;
    document.getElementById('filter-aktif').innerHTML = kategoriDipilih.toUpperCase() + ' <i class="fas fa-times" onclick="hapusFilter()"></i>';
}

// Fungsi klik tag populer di sidebar
function pilihTag(elemenTag) {
    // Hapus warna oranye dari tag sebelumnya
    const semuaTag = document.querySelectorAll('.tag-sidebar span');
    semuaTag.forEach(tag => tag.classList.remove('tag-terpilih'));

    // Beri warna oranye ke tag yang baru diklik
    elemenTag.classList.add('tag-terpilih');
    document.getElementById('filter-aktif').innerHTML = elemenTag.innerText + ' <i class="fas fa-times" onclick="hapusFilter()"></i>';
}

// Fungsi menghapus filter aktif
function hapusFilter() {
    document.getElementById('filter-aktif').innerText = 'Semua Produk';
    filterKategori('all');
}

function cariProdukAtas() {
    const kataKunci = document.getElementById('input-cari-atas').value.toLowerCase();
    const semuaKartu = document.querySelectorAll('.kartu-produk');
    let ketemu = 0;

    semuaKartu.forEach(function(kartu) {
        const nama = kartu.querySelector('.nama-produk').innerText.toLowerCase();
        if (nama.includes(kataKunci)) {
            kartu.style.display = 'block';
            ketemu++;
        } else {
            kartu.style.display = 'none';
        }
    });

    const hasilEl = document.getElementById('angka-hasil');
    if (hasilEl) hasilEl.innerText = ketemu;
}
