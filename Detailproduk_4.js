// 1. Fungsi untuk mengganti gambar utama saat thumbnail diklik
function gantiGambar(elementThumbnail) {
    const gambarUtama = document.getElementById('gambar-utama');
    gambarUtama.src = elementThumbnail.src;

    const semuaThumbnail = document.querySelectorAll('.thumb');
    semuaThumbnail.forEach(thumb => thumb.classList.remove('aktif'));
    elementThumbnail.classList.add('aktif');
}

// 2. Fungsi tombol tambah (+)
function tambahJumlah() {
    const inputJumlah = document.getElementById('angka-jumlah');
    let nilai = parseInt(inputJumlah.value);
    nilai++;
    // Format agar tetap 2 digit (misal: 01, 02, dst)
    inputJumlah.value = nilai < 10 ? '0' + nilai : nilai;
}

// 3. Fungsi tombol kurang (-)
function kurangiJumlah() {
    const inputJumlah = document.getElementById('angka-jumlah');
    let nilai = parseInt(inputJumlah.value);
    if (nilai > 1) {
        nilai--;
        inputJumlah.value = nilai < 10 ? '0' + nilai : nilai;
    }
}

// 4. Fungsi tombol ADD TO CART
function tambahKeKeranjang() {
    const jumlahBeli = parseInt(document.getElementById('angka-jumlah').value);
    
    let jumlahKeranjang = 2; // Nilai awal keranjang
    jumlahKeranjang += jumlahBeli;
    
    const badge = document.getElementById('badge-keranjang');
    if (badge) {
        badge.innerText = jumlahKeranjang;
    }
    
    alert(jumlahBeli + ' Tas Rajutan berhasil ditambahkan ke keranjang!');
    window.location.href = 'Keranjang.html';
}

function tambahKeKeranjang() {
    const jumlahBeli = parseInt(document.getElementById('angka-jumlah').value);
    
    // Sesuaikan nama produk, harga, dan gambar sesuai halaman produk masing-sanig (1, 2, atau 3)
    const produk = {
        nama: "Baju Rajut Wanita", // Ganti sesuai produk (Boneka Rajut / Tas Rajut)
        harga: 150000,             // Sesuaikan harga asli produk
        gambar: document.getElementById('gambar-utama').src,
        jumlah: jumlahBeli
    };

    // Ambil data keranjang dari localStorage atau buat array baru
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Cek apakah produk sudah ada di keranjang
    let index = keranjang.findIndex(item => item.nama === produk.nama);
    if (index !== -1) {
        keranjang[index].jumlah += jumlahBeli;
    } else {
        keranjang.push(produk);
    }

    // Simpan kembali ke localStorage
    localStorage.setItem('cart', JSON.stringify(keranjang));

    alert(jumlahBeli + ' produk berhasil ditambahkan ke keranjang!');
    window.location.href = 'Keranjang.html';
}
// 1. Fungsi untuk mengganti gambar utama saat thumbnail diklik
function gantiGambar(elementThumbnail) {
    const gambarUtama = document.getElementById('gambar-utama');
    gambarUtama.src = elementThumbnail.src;

    const semuaThumbnail = document.querySelectorAll('.thumb');
    semuaThumbnail.forEach(thumb => thumb.classList.remove('aktif'));
    elementThumbnail.classList.add('aktif');
}

// 2. Fungsi tombol tambah (+)
function tambahJumlah() {
    const inputJumlah = document.getElementById('angka-jumlah');
    let nilai = parseInt(inputJumlah.value);
    nilai++;
    inputJumlah.value = nilai < 10 ? '0' + nilai : nilai;
}

// 3. Fungsi tombol kurang (-)
function kurangiJumlah() {
    const inputJumlah = document.getElementById('angka-jumlah');
    let nilai = parseInt(inputJumlah.value);
    if (nilai > 1) {
        nilai--;
        inputJumlah.value = nilai < 10 ? '0' + nilai : nilai;
    }
}

// 4. Fungsi tombol ADD TO CART dengan localStorage
function tambahKeKeranjang() {
    const jumlahBeli = parseInt(document.getElementById('angka-jumlah').value);
    
    const produk = {
        nama: "Peci Rajutan",
        harga: 30000,
        gambar: document.getElementById('gambar-utama').src,
        jumlah: jumlahBeli
    };

    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    let index = keranjang.findIndex(item => item.nama === produk.nama);
    
    if (index !== -1) {
        keranjang[index].jumlah += jumlahBeli;
    } else {
        keranjang.push(produk);
    }

    localStorage.setItem('cart', JSON.stringify(keranjang));
    alert(jumlahBeli + ' Peci Rajutan berhasil ditambahkan ke keranjang!');
    window.location.href = 'Keranjang.html';
}