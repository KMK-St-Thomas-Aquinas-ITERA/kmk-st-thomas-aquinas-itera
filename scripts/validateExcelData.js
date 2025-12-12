// src/scripts/validateExcelData.js
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

// Fungsi untuk memeriksa format lirik
function checkLirikFormat(lirik, id, nomorLagu, judul) {
  const issues = [];
  
  if (!lirik || lirik.trim() === '') {
    issues.push(`[ERROR] Lirik kosong`);
    return issues;
  }
  
  // Periksa apakah ada pemisah bait (\n\n)
  if (!lirik.includes('\n\n')) {
    issues.push(`[WARNING] Tidak ada pemisah bait yang terdeteksi (baris kosong / double newline)`);
  }
  
  // Periksa apakah ada terlalu banyak spasi
  if (lirik.includes('  ')) {
    issues.push(`[WARNING] Ditemukan double spasi, mungkin tidak disengaja`);
  }
  
  // Periksa karakter tidak lazim yang mungkin masuk karena copy-paste
  const unusualChars = lirik.match(/[^\w\s.,;:'"!?()[\]{}\-+@#$%^&*=<>/\\|~`´áàâäéèêëíìîïóòôöúùûüñçÁÀÂÄÉÈÊËÍÌÎÏÓÒÔÖÚÙÛÜÑÇ]/g);
  if (unusualChars && unusualChars.length > 0) {
    issues.push(`[WARNING] Ditemukan karakter tidak lazim: ${Array.from(new Set(unusualChars)).join(', ')}`);
  }
  
  // Hitung jumlah bait
  const verses = lirik.split('\n\n');
  if (verses.length === 1) {
    issues.push(`[INFO] Hanya 1 bait terdeteksi`);
  } else {
    issues.push(`[INFO] ${verses.length} bait terdeteksi`);
  }
  
  return issues;
}

// Fungsi utama untuk validasi data
function validateExcelData(excelFilePath) {
  try {
    console.log(`Memvalidasi file Excel: ${excelFilePath}`);
    
    // Baca file Excel
    const workbook = xlsx.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Konversi ke JSON
    const data = xlsx.utils.sheet_to_json(worksheet);
    
    console.log(`Ditemukan ${data.length} lagu untuk divalidasi.`);
    
    // Validasi masing-masing baris
    const validationResults = [];
    const missingFields = [];
    
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const rowIndex = i + 2; // +2 karena Excel dimulai dari 1 dan ada header
      
      // Periksa field yang diperlukan
      if (!row.nomorLagu) missingFields.push(`Baris ${rowIndex}: Tidak ada nomorLagu`);
      if (!row.judul) missingFields.push(`Baris ${rowIndex}: Tidak ada judul`);
      if (!row.kategori) missingFields.push(`Baris ${rowIndex}: Tidak ada kategori`);
      if (!row.lirik) missingFields.push(`Baris ${rowIndex}: Tidak ada lirik`);
      
      // Periksa lirikPreview (opsional)
      if (!row.lirikPreview) console.log(`[INFO] Baris ${rowIndex}: Tidak ada lirikPreview, akan dibuat otomatis`);
      
      // Validasi lebih detail untuk lirik
      if (row.lirik) {
        const lirikIssues = checkLirikFormat(
          row.lirik,
          row.id || '',
          row.nomorLagu || '',
          row.judul || 'Tanpa Judul'
        );
        
        if (lirikIssues.length > 0) {
          validationResults.push({
            row: rowIndex,
            id: row.id || '',
            nomorLagu: row.nomorLagu || '',
            judul: row.judul || 'Tanpa Judul',
            issues: lirikIssues
          });
        }
      }
    }
    
    // Tampilkan hasil validasi
    console.log('\n===== HASIL VALIDASI =====\n');
    
    if (missingFields.length > 0) {
      console.log('\nField yang tidak ada:');
      missingFields.forEach(msg => console.log(msg));
    }
    
    if (validationResults.length > 0) {
      console.log('\nMasalah format lirik:');
      validationResults.forEach(result => {
        console.log(`\nLagu ${result.judul} (Nomor: ${result.nomorLagu}, Baris: ${result.row}):`);
        result.issues.forEach(issue => console.log(`  ${issue}`));
      });
    }
    
    // Buat laporan statistik
    const errorCount = validationResults.filter(r => r.issues.some(i => i.includes('[ERROR]'))).length;
    const warningCount = validationResults.filter(r => r.issues.some(i => i.includes('[WARNING]'))).length;
    
    console.log('\n===== RINGKASAN =====');
    console.log(`Total lagu: ${data.length}`);
    console.log(`Lagu dengan error: ${errorCount}`);
    console.log(`Lagu dengan warning: ${warningCount}`);
    console.log(`Lagu tanpa masalah: ${data.length - validationResults.length}`);
    
    // Export hasil validasi untuk lagu bermasalah
    if (validationResults.length > 0) {
      const validationReport = validationResults.map(result => ({
        row: result.row,
        id: result.id,
        nomorLagu: result.nomorLagu,
        judul: result.judul,
        issues: result.issues.join('\n')
      }));
      
      const reportPath = path.resolve(process.cwd(), 'validation-report.xlsx');
      const reportWorkbook = xlsx.utils.book_new();
      const reportWorksheet = xlsx.utils.json_to_sheet(validationReport);
      xlsx.utils.book_append_sheet(reportWorkbook, reportWorksheet, 'Validation Issues');
      xlsx.writeFile(reportWorkbook, reportPath);
      
      console.log(`\nLaporan validasi detail disimpan di: ${reportPath}`);
    }
    
  } catch (error) {
    console.error("Error selama validasi data:", error);
  }
}

// Dapatkan path file Excel dari argumen command line
const excelFilePath = process.argv[2];

if (!excelFilePath) {
  console.error('Error: Harap berikan path ke file Excel.');
  console.log('Penggunaan: node validateExcelData.js <path/ke/file.xlsx>');
  process.exit(1);
}

// Periksa apakah file ada
if (!fs.existsSync(excelFilePath)) {
  console.error(`Error: File Excel tidak ditemukan di ${excelFilePath}`);
  process.exit(1);
}

// Jalankan validasi
validateExcelData(excelFilePath);