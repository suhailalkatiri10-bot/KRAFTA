// Kode JavaScript pendukung untuk halaman detail pesanan
document.addEventListener("DOMContentLoaded", function() {
    console.halaman = "Halaman Detail Pesanan (Track Order) siap ditampilkan!";
});
document.addEventListener("DOMContentLoaded", function() {
    // Ambil data dari localStorage
    const savedTotal = localStorage.getItem('totalCheckout');
    const savedJumlah = localStorage.getItem('jumlahProdukCheckout');

    // Jika data ditemukan, perbarui tampilan di halaman Detailtrack.html
    if (savedTotal) {
        const elemenTotal = document.getElementById('total-harga-resi');
        if (elemenTotal) {
            elemenTotal.innerText = savedTotal;
        }
    }

    if (savedJumlah) {
        const elemenJumlah = document.getElementById('info-jumlah-produk');
        if (elemenJumlah) {
            elemenJumlah.innerText = savedJumlah + " Products";
        }
    }
});