// Tanggal otomatis
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('date').value = new Date().toISOString().split('T')[0];
});

// Simpan dan tampilkan hasil
document.getElementById('reflectionForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const form = e.target;
  const data = new FormData(form);
  const reflection = {};
  data.forEach((value, key) => reflection[key] = value);

  const result = document.getElementById('result');
  result.innerHTML = `
    <h2>Refleksi Mingguan</h2>
    <p><strong>Tanggal:</strong> ${reflection.date}</p>
    <p><strong>Mood:</strong> ${reflection.mood}</p>
    <p><strong>1. Interaksi Sosial:</strong><br>${reflection.socialInteraction}</p>
    <p><strong>2. Momen Keaslian:</strong><br>${reflection.authenticMoments}</p>
    <p><strong>3. Momen Ketidaktepatan:</strong><br>${reflection.maskMoments}</p>
    <p><strong>4. Mood dan Energi:</strong><br>${reflection.moodEnergy}</p>
    <p><strong>5. Nilai dan Tujuan:</strong><br>${reflection.valuesGoals}</p>
    <p><strong>6. Pertanyaan untuk Diri Sendiri:</strong><br>${reflection.selfQuestions}</p>
  `;

  form.style.display = 'none';
  result.style.display = 'block';
});

// Ekspor ke PDF
document.getElementById('exportPDF').addEventListener('click', () => {
  const element = document.getElementById('result');
  const today = new Date().toISOString().split('T')[0];
  html2pdf().from(element).save(`Refleksi-${today}.pdf`);
});