// Helper function untuk format harga
function formatHarga(harga) {
    if (!harga) return '0';
    return harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Helper function untuk format harga dengan prefix Rp
function formatHargaRupiah(harga) {
    if (!harga) return 'Rp 0';
    return 'Rp ' + formatHarga(harga);
}

// Export untuk penggunaan global
window.formatHarga = formatHarga;
window.formatHargaRupiah = formatHargaRupiah;
