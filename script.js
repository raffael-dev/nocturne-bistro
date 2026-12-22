// 1. STATE (Memori sementara di browser)
let keranjang = [];
let totalHarga = 0;
let slideAktif = 'makanan';

// 2. FUNGSI GANTI SLIDE (Support 3 Kategori)
function gantiSlide(kategori) {
    slideAktif = kategori;

    // A. Sembunyikan SEMUA slide dulu
    document.getElementById('slide-makanan').classList.add('hidden');
    document.getElementById('slide-minuman').classList.add('hidden');
    document.getElementById('slide-dessert').classList.add('hidden');

    // B. Matikan lampu merah (active) di SEMUA tombol tab dulu
    document.getElementById('btn-makanan').classList.remove('active');
    document.getElementById('btn-minuman').classList.remove('active');
    document.getElementById('btn-dessert').classList.remove('active');

    // C. Nyalakan slide & tombol yang sesuai dengan parameter 'kategori'
    document.getElementById('slide-' + kategori).classList.remove('hidden');
    document.getElementById('btn-' + kategori).classList.add('active');

    // D. Update tulisan tombol geser di bagian bawah
    const btnBottom = document.getElementById('btn-next-bottom');
    if (kategori === 'makanan') {
        btnBottom.innerText = 'Geser ke Menu Minuman →';
    } else if (kategori === 'minuman') {
        btnBottom.innerText = 'Geser ke Midnight Dessert →';
    } else {
        btnBottom.innerText = '← Kembali ke Hidangan Utama';
    }
}

function toggleSlide() {
    if (slideAktif === 'makanan') {
        gantiSlide('minuman');
    } else if (slideAktif === 'minuman') {
        gantiSlide('dessert');
    } else {
        gantiSlide('makanan');
    }
}


function toggleSlide() {
    gantiSlide(slideAktif === 'makanan' ? 'minuman' : 'makanan');
}

// 3. TAMBAH & HAPUS ITEM SATUAN (Operasi Array: push & splice)
function tambahKeKeranjang(nama, harga) {
    keranjang.push({ nama, harga });
    totalHarga += harga;
    updateTampilan();
}

function hapusSatuItem(index) {
    totalHarga -= keranjang[index].harga;
    keranjang.splice(index, 1);
    updateTampilan();
}

function resetKeranjang() {
    keranjang = [];
    totalHarga = 0;
    updateTampilan();
}

// 4. RENDER ULANG TAMPILAN (DOM Manipulation)
function updateTampilan() {
    document.getElementById('cart-count').innerText = keranjang.length;
    document.getElementById('cart-total').innerText = totalHarga.toLocaleString('id-ID');
    document.getElementById('checkout-total-text').innerText = totalHarga.toLocaleString('id-ID');

    const listEl = document.getElementById('cart-list');
    listEl.innerHTML = '';

    if (keranjang.length === 0) {
        listEl.innerHTML = '<li class="empty-msg">Belum ada hidangan di mejamu...</li>';
        return;
    }

    keranjang.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'cart-item-row';
        li.innerHTML = `
            <span>${item.nama} — Rp ${item.harga.toLocaleString('id-ID')}</span>
            <button class="btn-del-item" onclick="hapusSatuItem(${index})">✕</button>
        `;
        listEl.appendChild(li);
    });
}

// 5. VALIDASI INPUT & KIRIM PESANAN
function kirimPesanan() {
    const namaTamu = document.getElementById('vip-name').value.trim();

    if (keranjang.length === 0) {
        alert('Mejamu masih kosong! Pilih hidangan atau minuman dulu.');
        return;
    }
    if (namaTamu === '') {
        alert('Isi dulu Nama Tamu atau Nomor Meja VIP sebelum mengirim pesanan!');
        return;
    }

    alert(`Pesanan untuk [${namaTamu}] diterima Dapur Nocturne!\nTotal: Rp ${totalHarga.toLocaleString('id-ID')}\nKurir bayangan sedang meluncur.`);
    document.getElementById('vip-name').value = '';
    resetKeranjang();
}

// 6. LIVE SEARCH MENU (Global ke Semua Kategori)
function cariMenu() {
    const kataKunci = document.getElementById('search-input').value.toLowerCase().trim();
    const semuaKartu = document.querySelectorAll('.menu-card');
    const semuaSlide = ['slide-makanan', 'slide-minuman', 'slide-dessert'];

    if (kataKunci === '') {
        // Kalau kotak search kosong, kembalikan semua kartu & tampilkan slide aktif saja
        semuaKartu.forEach(kartu => kartu.style.display = 'flex');
        gantiSlide(slideAktif);
        return;
    }

    // Buka semua wadah slide sementara agar hasil pencarian lintas kategori terlihat
    semuaSlide.forEach(id => {
        document.getElementById(id).classList.remove('hidden');
    });

    // Saring semua 9 kartu sekaligus
    semuaKartu.forEach((kartu) => {
        const isiTeks = kartu.innerText.toLowerCase();
        if (isiTeks.includes(kataKunci)) {
            kartu.style.display = 'flex';
        } else {
            kartu.style.display = 'none';
        }
    });
}
