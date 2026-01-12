// 1. Fungsi Menampilkan Tanggal Hijriah di Header
function updateHijriDate() {
    const today = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        calendar: 'islamic-uma' 
    };
    const formatter = new Intl.DateTimeFormat('id-ID-u-ca-islamic-uma', options);
    document.getElementById('hijri-display').innerText = "📅 " + formatter.format(today);
}

// 2. Variabel Penampung Data
let transactions = [];
let totalSaldo = 0;

// 3. Fungsi Tambah Transaksi
const form = document.getElementById('finance-form');
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const desc = document.getElementById('desc').value;
    const amount = parseInt(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    // Ambil tanggal hijriah saat input dilakukan
    const hijriDate = new Intl.DateTimeFormat('id-ID-u-ca-islamic-uma', {
        day: 'numeric', month: 'long', year: 'numeric'
    }).format(new Date());

    const transaction = { hijriDate, desc, amount, type };
    transactions.push(transaction);

    updateUI();
    form.reset();
});

// 4. Update Tampilan Tabel & Saldo
function updateUI() {
    const list = document.getElementById('transaction-list');
    list.innerHTML = "";
    totalSaldo = 0;

    transactions.forEach(t => {
        const row = document.createElement('tr');
        const displayAmount = t.type === 'masuk' ? `+ Rp ${t.amount.toLocaleString()}` : `- Rp ${t.amount.toLocaleString()}`;
        const colorClass = t.type === 'masuk' ? 'text-masuk' : 'text-keluar';

        if(t.type === 'masuk') totalSaldo += t.amount;
        else totalSaldo -= t.amount;

        row.innerHTML = `
            <td><small class="text-muted">${t.hijriDate}</small></td>
            <td>${t.desc}</td>
            <td class="${colorClass}">${displayAmount}</td>
        `;
        list.appendChild(row);
    });

    document.getElementById('total-saldo').innerText = `Saldo: Rp ${totalSaldo.toLocaleString()}`;
}

// Jalankan fungsi saat halaman dimuat
updateHijriDate();