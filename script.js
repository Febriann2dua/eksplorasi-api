// 1. Inisialisasi: Ambil data dari LocalStorage
let koleksiSaya = JSON.parse(localStorage.getItem('pokedex_user')) || [];

// Langsung tampilkan koleksi saat halaman dimuat
tampilkanKoleksi();

// 2. Fungsi Cari Manual
async function cariData() {
    const namaInput = document.getElementById('input-nama').value.trim().toLowerCase();
    const wadah = document.getElementById('wadah-data');
    const polaAman = /^[a-z0-9-]+$/;

    if (namaInput === "" || !polaAman.test(namaInput)) {
        wadah.innerHTML = '<p style="color:red;">Input tidak valid!</p>';
        return;
    }

    wadah.innerHTML = '<p>Mencari...</p>';
    try {
        const respons = await fetch(`https://pokeapi.co/api/v2/pokemon/${namaInput}`);
        if (!respons.ok) throw new Error('Not found');
        const data = await respons.json();
        renderKartu(data, 'wadah-data');
    } catch (e) {
        wadah.innerHTML = '<p style="color:red;">Tidak ditemukan.</p>';
    }
}

// 3. Fungsi Gacha
async function gachaKarakter() {
    const wadah = document.getElementById('wadah-data');
    wadah.innerHTML = '<p>Mengundi... 🎲</p>';
    const idAcak = Math.floor(Math.random() * 1025) + 1;

    try {
        const respons = await fetch(`https://pokeapi.co/api/v2/pokemon/${idAcak}`);
        if (!respons.ok) throw new Error('Gagal');
        const data = await respons.json();
        
        renderKartu(data, 'wadah-data');
        simpanKeKoleksi(data);
    } catch (e) {
        wadah.innerHTML = '<p>Gagal gacha.</p>';
    }
}

// 4. Fungsi Cetak Kartu ke Layar
function renderKartu(data, targetId) {
    const target = document.getElementById(targetId);
    const htmlKartu = `
        <div class="kartu">
            <p style="color: #ccc; font-size: 10px;">ID #${data.id}</p>
            <h3>${data.name.toUpperCase()}</h3>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <p>Berat: ${data.weight} hg</p>
        </div>
    `;
    
    if (targetId === 'wadah-data') {
        target.innerHTML = htmlKartu; // Ganti isinya
    } else {
        target.innerHTML += htmlKartu; // Tambah ke sebelahnya
    }
}

// 5. Fungsi Local Storage
function simpanKeKoleksi(pokemon) {
    koleksiSaya.push({
        id: pokemon.id,
        name: pokemon.name,
        sprites: { front_default: pokemon.sprites.front_default },
        weight: pokemon.weight
    });

    localStorage.setItem('pokedex_user', JSON.stringify(koleksiSaya));
    tampilkanKoleksi();
}

function tampilkanKoleksi() {
    const gudang = document.getElementById('gudang-koleksi');
    gudang.innerHTML = ""; 
    
    koleksiSaya.forEach(pokemon => {
        renderKartu(pokemon, 'gudang-koleksi');
    });
}

// 6. Fungsi Reset Data (Hapus Koleksi)
function resetKoleksi() {
    // Memberikan peringatan konfirmasi agar tidak asal terhapus
    const yakin = confirm("Apakah kamu yakin ingin menghapus SEMUA koleksi? Data yang terhapus tidak bisa dikembalikan.");
    
    if (yakin) {
        // A. Kosongkan variabel array di memori
        koleksiSaya = [];
        
        // B. Hapus data yang ada di LocalStorage peramban
        localStorage.removeItem('pokedex_user');
        
        // C. Perbarui tampilan layar agar gudang terlihat kosong
        tampilkanKoleksi();
        
        alert("Gudang berhasil dikosongkan!");
    }
}