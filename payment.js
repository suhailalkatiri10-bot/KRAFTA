document.addEventListener("DOMContentLoaded", function() {
    muatRingkasanPesanan();
});

// Format angka ke Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Memuat item dari localStorage ke Order Summary
function muatRingkasanPesanan() {
    const containerItem = document.getElementById('daftar-item-summary');
    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];

    containerItem.innerHTML = '';

    if (keranjang.length === 0) {
        containerItem.innerHTML = `<p style="font-size: 13px; color: #77878F;">Tidak ada produk di keranjang.</p>`;
        document.getElementById('summary-subtotal').innerText = formatRupiah(0);
        document.getElementById('summary-total').innerText = formatRupiah(0);
        document.getElementById('badge-keranjang').innerText = 0;
        return;
    }

    let totalKeseluruhan = 0;
    let totalItem = 0;

    keranjang.forEach(item => {
        const subtotal = item.harga * item.jumlah;
        totalKeseluruhan += subtotal;
        totalItem += item.jumlah;

        const htmlItem = `
            <div class="item-summary">
                <img src="${item.gambar}" alt="${item.nama}">
                <div class="detail-item-summary">
                    <p>${item.nama}</p>
                    <small>${item.jumlah} x <strong>${formatRupiah(item.harga)}</strong></small>
                </div>
            </div>
        `;
        containerItem.innerHTML += htmlItem;
    });

    document.getElementById('summary-subtotal').innerText = formatRupiah(totalKeseluruhan);
    document.getElementById('summary-total').innerText = formatRupiah(totalKeseluruhan);
    
    const badge = document.getElementById('badge-keranjang');
    if (badge) {
        badge.innerText = totalItem;
    }
}

// Ganti tampilan detail berdasarkan metode pembayaran yang dipilih
function pilihMetode(elemenLabel, tipe) {
    const semuaOpsi = document.querySelectorAll('.opsi-metode');
    semuaOpsi.forEach(opsi => opsi.classList.remove('aktif'));
    elemenLabel.classList.add('aktif');

    const boxDetail = document.getElementById('detail-metode');

    if (tipe === 'cod') {
        boxDetail.innerHTML = `
            <p><i class="fas fa-info-circle"></i> Siapkan uang tunai sesuai total tagihan saat kurir tiba di alamat Anda.</p>
        `;
    } else if (tipe === 'bank') {
        boxDetail.innerHTML = `
            <p><strong>Transfer ke Rekening Resmi KRAFTA:</strong></p>
            <p>• BCA: <strong>1234-567-890</strong> a.n. KRAFTA STORE</p>
            <p>• Mandiri: <strong>098-765-4321</strong> a.n. KRAFTA STORE</p>
            <small style="color: #77878F;">Pesanan akan langsung diproses setelah pembayaran terverifikasi.</small>
        `;
    } else if (tipe === 'ewallet') {
        boxDetail.innerHTML = `
            <p><i class="fas fa-qrcode"></i> Pembayaran instan melalui <strong>GoPay, OVO, DANA, ShopeePay, atau QRIS</strong>.</p>
            <p>Nomor tujuan E-Wallet: <strong>0812-3456-7890 (KRAFTA)</strong></p>
        `;
    } else if (tipe === 'kartu') {
        boxDetail.innerHTML = `
            <p><strong>Masukkan Detail Kartu Debit / Kredit:</strong></p>
            <div class="input-kartu-grid">
                <input type="text" placeholder="Nama Pemilik Kartu" required>
                <input type="text" placeholder="Nomor Kartu (16 digit)" maxlength="19" required>
                <input type="text" placeholder="MM / YY" maxlength="5" required>
                <input type="password" placeholder="CVV" maxlength="3" required>
            </div>
        `;
    }
}

// Proses penyelesaian pesanan
function prosesPembayaran(event) {
    event.preventDefault();

    let keranjang = JSON.parse(localStorage.getItem('cart')) || [];
    if (keranjang.length === 0) {
        alert("Keranjang Anda kosong! Silakan pilih produk terlebih dahulu.");
        window.location.href = 'Homepage.html';
        return;
    }

    const nama = document.getElementById('nama-penerima').value;
    const metodeDipilih = document.querySelector('input[name="metode"]:checked').value;
    const totalBayar = document.getElementById('summary-total').innerText;

    // Buat nomor resi acak
    const orderId = '#' + Math.floor(10000000 + Math.random() * 90000000);

    // Simpan riwayat pesanan terakhir ke localStorage (opsional untuk Detailtrack.html)
    const dataPesanan = {
        orderId: orderId,
        penerima: nama,
        metode: metodeDipilih,
        total: totalBayar,
        items: keranjang,
        tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    };
    localStorage.setItem('lastOrder', JSON.stringify(dataPesanan));

    // Kosongkan keranjang setelah berhasil checkout
    localStorage.removeItem('cart');

    alert(`Pembayaran Berhasil!\n\nOrder ID: ${orderId}\nAtas Nama: ${nama}\nMetode: ${metodeDipilih}\nTotal: ${totalBayar}\n\nMengarahkan ke halaman lacak pesanan...`);
    window.location.href = 'Detailtrack.html';
}