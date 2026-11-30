// Fungsi saat tombol "Custom Order" ditekan
function kirimCustomOrder(event) {
    event.preventDefault(); // Mencegah halaman agar tidak refresh otomatis

    const catatan = document.getElementById('catatan-custom').value;

    if (catatan.trim() === "") {
        alert("Silakan deskripsikan keinginan Anda terlebih dahulu!");
        return;
    }

    alert("Berhasil! Permintaan Custom Order Anda telah dikirim. Kami akan segera menghubungi Anda.");
    
    // Mengosongkan kembali kotak teks setelah dikirim
    document.getElementById('catatan-custom').value = "";
}