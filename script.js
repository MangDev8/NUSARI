// Memastikan seluruh HTML selesai dimuat sebelum menjalankan script
document.addEventListener("DOMContentLoaded", function() {

    // =========================================================
    // 1. LOGIKA MENU HAMBURGER (NAVBAR HP)
    // =========================================================
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const semuaLink = document.querySelectorAll('.nav-links a');

    if (hamburgerBtn && navLinks) {
        // Buka / tutup menu saat tombol hamburger diklik
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Mencegah event click bocor ke document
            hamburgerBtn.classList.toggle('aktif');
            navLinks.classList.toggle('buka');
        });

        // Otomatis tutup menu saat salah satu link diklik
        semuaLink.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('aktif');
                navLinks.classList.remove('buka');
            });
        });

        // Otomatis tutup menu jika pengguna mengklik area di luar navbar
        document.addEventListener('click', (e) => {
            if (!hamburgerBtn.contains(e.target) && !navLinks.contains(e.target)) {
                hamburgerBtn.classList.remove('aktif');
                navLinks.classList.remove('buka');
            }
        });
    }


    // =========================================================
    // 2. AMBIL ELEMEN GALERI & LIGHTBOX
    // =========================================================
    const semuaFotoRapat = document.querySelectorAll('.item-rapat'); 
    const tombolFilter = document.querySelectorAll('.btn-filter');

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxJudul = document.getElementById('lightbox-judul');
    const lightboxTanggal = document.getElementById('lightbox-tanggal');
    const lightboxDownload = document.getElementById('lightbox-download');
    const btnTutup = document.querySelector('.btn-tutup');


    // =========================================================
    // 3. LOGIKA FILTER KATEGORI
    // =========================================================
    if (tombolFilter.length > 0) {
        tombolFilter.forEach(tombol => {
            tombol.addEventListener('click', function() {
                tombolFilter.forEach(t => t.classList.remove('aktif'));
                this.classList.add('aktif');

                const kategoriPilihan = this.getAttribute('data-filter');

                semuaFotoRapat.forEach(foto => {
                    if (kategoriPilihan === 'semua' || foto.classList.contains(kategoriPilihan)) {
                        foto.classList.remove('sembunyi'); 
                    } else {
                        foto.classList.add('sembunyi'); 
                    }
                });
            });
        });
    }


    // =========================================================
    // 4. LOGIKA LIGHTBOX (KLIK PERBESAR GAMBAR)
    // =========================================================
    if (lightbox && btnTutup) {
        semuaFotoRapat.forEach(foto => {
            foto.addEventListener('click', function() {
                const imgEl = this.querySelector('img');
                const judulEl = this.querySelector('.data-sembunyi h3');
                const tanggalEl = this.querySelector('.data-sembunyi p');

                if (imgEl) {
                    const imgSrc = imgEl.src;
                    const judulFoto = judulEl ? judulEl.innerText : 'Tanpa Judul';
                    const tanggalFoto = tanggalEl ? tanggalEl.innerText : '';

                    if (lightboxImg) lightboxImg.src = imgSrc;
                    if (lightboxJudul) lightboxJudul.innerText = judulFoto;
                    if (lightboxTanggal) lightboxTanggal.innerText = tanggalFoto;
                    if (lightboxDownload) lightboxDownload.href = imgSrc;
                    
                    lightbox.classList.remove('sembunyi');
                }
            });
        });

        // Tutup Lightbox saat tombol "X" diklik
        btnTutup.addEventListener('click', function() {
            lightbox.classList.add('sembunyi');
        });

        // Tutup Lightbox saat area gelap di luar gambar diklik
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.classList.add('sembunyi');
            }
        });
    }


    // =========================================================
    // 5. TUTUP POP-UP / MENU DENGAN TOMBOL ESCAPE (KEYBOARD)
    // =========================================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (lightbox && !lightbox.classList.contains('sembunyi')) {
                lightbox.classList.add('sembunyi');
            }
            if (hamburgerBtn && navLinks && navLinks.classList.contains('buka')) {
                hamburgerBtn.classList.remove('aktif');
                navLinks.classList.remove('buka');
            }
        }
    });

});
