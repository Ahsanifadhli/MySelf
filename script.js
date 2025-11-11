// Tanggal otomatis saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('date').value = today;
});

// Simpan refleksi ke localStorage dan tampilkan
document.getElementById('reflectionForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const reflection = {};
  formData.forEach((value, key) => reflection[key] = value);

  localStorage.setItem('weeklyReflection', JSON.stringify(reflection));

  document.getElementById('output').innerHTML = `
    <h3>Refleksi Tersimpan:</h3>
    <pre>${JSON.stringify(reflection, null, 2)}</pre>
  `;
});

// Export ke PDF
document.getElementById('exportPDF').addEventListener('click', function () {
  const element = document.getElementById('reflectionForm');
  html2pdf().from(element).save('Refleksi-Mingguan.pdf');
});