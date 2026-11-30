// Fungsi saat tombol "Sign Out" ditekan
function prosesSignOut(event) {
    event.preventDefault(); // Mencegah halaman refresh

    const konfirmasi = confirm("Apakah Anda yakin ingin keluar (Sign Out) dari akun ini?");
    
    if (konfirmasi) {
        alert("Anda berhasil keluar! Mengarahkan kembali ke halaman Login...");
        // Mengarahkan ke halaman login (index.html)
        window.location.href = "Login.html";
    }
}