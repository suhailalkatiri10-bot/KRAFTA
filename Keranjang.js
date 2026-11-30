// Jalankan fungsi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    muatKeranjang();
});

// Fungsi untuk mengubah angka menjadi format Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Fungsi memuat data keranjang dari localStorage dan merendernya ke tabel
function muatKeranjang() {
    const tbody = document.getElementById('isi-keranjang');
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    
    tbody.innerHTML = '';

    if (keranjang.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; padding: 30px; color: #77878F;">Keranjang belanja Anda masih kosong.</td></tr>`;
        document.getElementById('ringkasan-subtotal').innerText = formatRupiah(0);
        document.getElementById('ringkasan-total').innerText = formatRupiah(0);
        document.getElementById('badge-keranjang').innerText = 0;
        return;
    }

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        const qtyFormatted = item.jumlah < 10 ? '0' + item.jumlah : item.jumlah;

        const barisHtml = `
            <tr class="baris-barang" data-index="${index}" data-harga="${item.harga}">
                <td>
                    <div class="info-produk-tabel">
                        <button class="tombol-hapus" onclick="hapusBarang(${index})"><i class="far fa-times-circle"></i></button>
                        <img src="${item.gambar}" alt="${item.nama}">
                        <span>${item.nama}</span>
                    </div>
                </td>
                <td class="teks-harga">${formatRupiah(item.harga)}</td>
                <td>
                    <div class="pengatur-jumlah">
                        <button onclick="ubahJumlah(${index}, -1)">-</button>
                        <input type="text" class="input-qty" value="${qtyFormatted}" readonly>
                        <button onclick="ubahJumlah(${index}, 1)">+</button>
                    </div>
                </td>
                <td class="teks-subtotal">${formatRupiah(subtotal)}</td>
            </tr>
        `;
        tbody.innerHTML += barisHtml;
    });

    hitungTotalKeranjang();
}

// Fungsi mengubah jumlah (qty) produk di keranjang
function ubahJumlah(index, perubahan) {
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (keranjang[index]) {
        keranjang[index].jumlah += perubahan;
        if (keranjang[index].jumlah < 1) {
            keranjang[index].jumlah = 1;
        }
        localStorage.setItem('cart', JSON.stringify(keranjang));
        muatKeranjang();
    }
}

// Fungsi menghapus produk tertentu dari keranjang
function hapusBarang(index) {
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    keranjang.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(keranjang));
    muatKeranjang();
}

// Fungsi menghitung total keseluruhan belanja
function hitungTotalKeranjang() {
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    let totalKeseluruhan = 0;
    let totalItem = 0;

    keranjang.forEach(item => {
        totalKeseluruhan += item.harga * item.jumlah;
        totalItem += item.jumlah;
    });

    document.getElementById('ringkasan-subtotal').innerText = formatRupiah(totalKeseluruhan);
    document.getElementById('ringkasan-total').innerText = formatRupiah(totalKeseluruhan);
    
    const badge = document.getElementById('badge-keranjang');
    if (badge) {
        badge.innerText = totalItem;
    }
}

// Fungsi saat tombol Proceed to Checkout ditekan
function prosesCheckout() {
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    if (keranjang.length === 0) {
        alert("Keranjang Anda masih kosong. Silakan belanja terlebih dahulu!");
        return;
    }
    window.location.href = 'Payment.html';
}

function tambahKeKeranjang() {
    const jumlahBeli = parseInt(document.getElementById('angka-jumlah').value);
    
    // Sesuaikan nama, harga, dan gambar berdasarkan produk masing-masing
    const produk = {
        nama: "Baju Rajutan", // Contoh untuk produk 1 (Ganti jadi "Boneka Rajutan" atau "Tas Rajutan" untuk produk lain)
        harga: 130000,          // Sesuaikan harga asli produk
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

    alert(jumlahBeli + ' produk berhasil ditambahkan ke keranjang!');
    window.location.href = 'Keranjang.html';
}
function ubahJumlah(index, perubahan) {
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    if (keranjang[index]) {
        keranjang[index].jumlah += perubahan;
        if (keranjang[index].jumlah < 1) keranjang[index].jumlah = 1;
        localStorage.setItem('cart', JSON.stringify(keranjang));
        muatKeranjang(); // Ini akan memuat ulang tampilan dan menghitung total baru
    }
}
const produk = {
    nama: "Baju Rajutan",
    harga: 150000, // Harus berupa angka (integer)
    jumlah: 1
};