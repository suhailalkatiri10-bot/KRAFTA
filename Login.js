// Fungsi untuk berpindah antara tab Sign In dan Sign Up
function gantiTab(tab) {
    const formSignin = document.getElementById('form-signin');
    const formSignup = document.getElementById('form-signup');
    const btnSignin = document.getElementById('btn-signin');
    const btnSignup = document.getElementById('btn-signup');

    if (tab === 'signin') {
        formSignin.classList.remove('sembunyi');
        formSignup.classList.add('sembunyi');
        btnSignin.classList.add('aktif');
        btnSignup.classList.remove('aktif');
    } else {
        formSignup.classList.remove('sembunyi');
        formSignin.classList.add('sembunyi');
        btnSignup.classList.add('aktif');
        btnSignin.classList.remove('aktif');
    }
}

// Fungsi untuk melihat/menyembunyikan password saat ikon mata diklik
function lihatPassword(idInput, ikon) {
    const input = document.getElementById(idInput);
    
    if (input.type === 'password') {
        input.type = 'text';
        ikon.classList.remove('fa-eye');
        ikon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        ikon.classList.remove('fa-eye-slash');
        ikon.classList.add('fa-eye');
    }
}

// Fungsi simulasi saat tombol Sign In ditekan
function prosesLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email-login').value;
    alert('Berhasil masuk dengan email: ' + email);
    window.location.href = 'Homepage.html';
}

// Fungsi simulasi saat tombol Sign Up ditekan
function prosesDaftar(event) {
    event.preventDefault();
    alert('Pendaftaran berhasil! Mengarahkan ke halaman utama...');
    window.location.href = 'Homepage.html';
}