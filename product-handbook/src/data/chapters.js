const CHAPTERS = [
  {
    id: 'home',
    nav: false, // hidden from nav, accessible as root
  },
  {
    id: 'welcome',
    num: '00',
    tag: 'intro',
    tagLabel: 'Pengenalan',
    title: 'Welcome to AIRIS',
    desc: 'Awal mula, tim produk, dan siapa yang kita layani.',
    sections: [
      {
        title: 'Awal mula AIRIS',
        body: `Cerita dimulai dari sebuah diskusi antara dr. Reyhan dan Mas Mian. RSUI masih menggunakan Infinitt PACS dari Korea — sistem yang cukup besar dengan biaya yang tidak kecil. Muncul satu pertanyaan sederhana: "Kenapa kita tidak bangun sendiri?"

Dari pertanyaan itu lahirlah AIRIS. Platform berbasis web untuk membantu proses kerja radiologi — menerima gambar pemeriksaan, mengelola pasien dan worklist, melihat hasil scan, dan membuat laporan radiologi. Dibangun oleh tim lokal, untuk kebutuhan nyata rumah sakit di Indonesia.`,
      },
      {
        title: 'Apa itu AIRIS PACS?',
        body: `AIRIS adalah platform AI for Radiology and Imaging Suite — sistem berbasis web yang menghubungkan seluruh alur kerja radiologi dalam satu platform. Dari order masuk via HIS & RIS, pengelolaan worklist, pembacaan citra di viewer, hingga laporan digital yang terverifikasi.`,
        features: [
          { icon: '📥', name: 'Terima order dari HIS/RIS', desc: 'Integrasi langsung dengan sistem informasi rumah sakit.' },
          { icon: '📋', name: 'Kelola worklist', desc: 'Prioritas studi otomatis berdasarkan urgensi klinis.' },
          { icon: '🖥️', name: 'Baca citra di viewer', desc: 'DICOM viewer dengan AI overlay terintegrasi.' },
          { icon: '📄', name: 'Laporan digital', desc: 'Reporting, verifikasi, dan approval dalam satu sistem.' }
        ]
      },
      {
        title: 'Biar kebayang, jadi gini alurnya',
        body: `Dari pasien mendaftar di HIS sampai hasilnya bisa dibaca di Viewer — beginilah alur pemeriksaan radiologi mengalir melewati setiap sistem yang saling terhubung.`,
        image: {
          src: 'alur.png',
          alt: 'Alur Pasien Radiologi — dari pendaftaran di HIS, masuk ke RIS, ruang radiologi, modalitas, worklist, hingga interpretasi di Viewer',
          caption: 'Alur Pasien Radiologi: HIS → RIS → Modalitas → PACS → Viewer'
        }
      },
      {
        title: 'Tim AIRIS',
        body: `AIRIS dibangun oleh tim kecil yang bergerak cepat. Dimulai 2025 dengan fondasi awal, berkembang di 2026 dengan tim yang lebih lengkap — product, engineering, QA, design, dan business dev yang bekerja bersama membangun produk ini dari nol.`,
        callout: {
          type: 'tip',
          label: 'Our Experts',
          text: 'Dipimpin oleh dr. Reyhan, M. Febrian dan Big Zaman — didukung oleh tim engineer, designer, QA, dan business dev yang terus bertumbuh.'
        },
        image: {
          src: 'kso-airis.png',
          alt: 'Our Experts — tim KSO AIRIS'
        }
      },
      {
        title: 'Mengenal Rekan Kolaborasi Airis',
        body: `Sebagai designer AIRIS, kamu akan sering berdiskusi dengan berbagai stakeholder di tim internal maupun eksternal. Memahami cara mereka bekerja akan membantu proses desain berjalan lebih efektif.`,
        image: {
          src: 'karakter_stakeholder.png',
          alt: 'Karakter rekan kolaborasi AIRIS — Radiologist, Radiographer, PM, Co-PM, dan Intern Dev beserta fokus utama dan cara komunikasi masing-masing'
        }
      },
      {
        title: '5 Modul Airis',
        body: `AIRIS terdiri dari lima modul yang saling terhubung, mencakup seluruh alur kerja radiologi dari order masuk hingga laporan keluar.`,
        features: [
          { icon: '📋', name: 'AIRIS Worklist', desc: 'Daftar pemeriksaan berdasarkan prioritas — stat, high, routine — lengkap dengan status studi dan informasi pasien.' },
          { icon: '🩻', name: 'Radiology Worklist', desc: 'Daftar pekerjaan pemeriksaan radiologi yang harus diproses oleh radiografer atau radiolog.' },
          { icon: '🔗', name: 'Matching Worklist', desc: 'Proses pencocokan data pemeriksaan dari HIS & perangkat modalitas.' },
          { icon: '📊', name: 'Statistic Dashboard', desc: 'Menampilkan data performa proses pemeriksaan dalam sistem AIRIS PACS.' },
          { icon: '🤖', name: 'AI Modules', desc: 'Mengelola konfigurasi, status, dan pengaturan modul AI yang tersedia dalam sistem.' }
        ]
      },
      {
        title: 'Siapa yang menggunakan AIRIS?',
        body: `Lima stakeholder berbeda, satu platform yang sama. Setiap pengguna punya kebutuhan yang berbeda — AIRIS dirancang untuk melayani semuanya.`,
        stakeholders: [
          { emoji: '🩻', role: 'Radiolog', desc: 'Membaca studi, menganalisis citra dengan bantuan AI, dan mengesahkan laporan radiologi digital.' },
          { emoji: '👨‍⚕️', role: 'Dokter Klinis', desc: 'Mengakses hasil radiologi untuk mendukung diagnosis dan menentukan tindak lanjut terapi.' },
          { emoji: '🔬', role: 'Radiografer', desc: 'Menerima order dari SIMRS, memverifikasi data pasien, dan memastikan studi terkirim ke modalitas dengan benar.' },
          { emoji: '💻', role: 'Tim IT RS', desc: 'Menjaga sistem berjalan — integrasi SIMRS, konfigurasi user, keamanan data, dan monitoring performa.' },
          { emoji: '📈', role: 'Manajemen RS', desc: 'Memantau performa layanan radiologi lewat dashboard analitik untuk pengambilan keputusan strategis.' }
        ]
      }
    ]
  },
  {
    id: 'design-story',
    num: '01',
    tag: 'story',
    tagLabel: 'Design Story',
    title: 'Why Airis Dark Mode?',
    desc: 'Lima iterasi, untuk keputusan desain yang bukan asumsi.',
    sections: [
      {
        title: 'Tantangan awal: tanpa latar belakang medis',
        body: `Tim AIRIS tidak berasal dari latar belakang medis. Karena itu, kami memulai dengan banyak belajar dari pengguna.

Versi awal AIRIS dibuat dengan pendekatan desain yang umum: light mode, tampilan bersih, dan mudah dibaca. Namun seiring memahami cara kerja radiolog, kami menyadari bahwa desain yang terlihat baik belum tentu nyaman digunakan sehari-hari.`,
      },
      {
        title: 'Ideasi: belajar dari PACS yang sudah ada',
        body: `Sebelum membangun, kami mempelajari sistem PACS yang sudah digunakan rumah sakit di Indonesia — Infinitt, PSP, OHIF, dan Orthanc. Masing-masing punya pendekatan berbeda dalam menampilkan data dan gambar medis.`,
        image: {
          src: 'ideasi_airis.png',
          alt: 'Studi referensi PACS yang sudah ada — Infinitt, PSP, OHIF, dan Orthanc'
        },
        features: [
          { icon: '🖥️', name: 'Infinitt', desc: 'PACS enterprise yang sudah lama digunakan RSUI. Desktop app, dark interface, fitur lengkap tapi kompleks.' },
          { icon: '🔬', name: 'PSP', desc: 'Viewer dengan pendekatan klinis yang kuat. Layout padat, orientasi pada efisiensi pembacaan.' },
          { icon: '🌐', name: 'OHIF', desc: 'Open-source web viewer modern. Clean, modular, menjadi salah satu referensi arsitektur AIRIS.' },
          { icon: '🗄️', name: 'Orthanc', desc: 'DICOM server open-source yang ringan. Fokus pada penyimpanan dan pertukaran citra medis — referensi untuk arsitektur backend AIRIS.' }
        ],
        callout: {
          type: 'tip',
          label: 'Insight dari kompetitor',
          text: 'Satu pola yang konsisten dari semua referensi: hampir semua PACS profesional menggunakan dark interface untuk area pembacaan gambar.'
        }
      },
      {
        title: 'Butuh sekitar 5 iterasi',
        body: `Sebelum sampai ke AIRIS yang sekarang, ada setidaknya lima kali iterasi yang kami lalui.

Awalnya, yakin kalau design light mode adalah pilihan terbaik. Tampilannya bersih, modern, dan terasa profesional.

Namun saat mulai digunakan oleh radiolog, ternyata kebutuhan di lapangan berbeda. Apa yang terlihat nyaman di layar designer belum tentu nyaman digunakan berjam-jam untuk membaca hasil pemeriksaan.`
      },
      {
        title: 'Usability testing di RSCM',
        body: `Saat melakukan usability testing pertama kali di RS. Dr. Cipto Mangunkusumo (RSCM), di situlah kami mendapatkan feedback langsung dari beberapa radiologist yang hadir.`,
        callout: {
          type: 'decision',
          label: 'Feedback langsung dari radiologist RSCM',
          text: 'Radiologist terbiasa bekerja dalam kondisi ruangan yang digelapkan. Mata mereka sudah terkondisi untuk dark interface — bukan sekadar preferensi estetika, tapi kebutuhan klinis. Light mode yang kami banggakan justru menyulitkan mereka membaca gambar. Kalau dipaksakan, malah menyusahkan user.'
        },
        image: {
          src: 'iterasi_airis.png',
          alt: 'Iterasi eksplorasi desain AIRIS dari light mode hingga dark mode'
        }
      },
      {
        title: 'Keputusan final: dark mode sebagai default',
        body: `Dari iterasi keempat dan kelima, arah menjadi jelas. Dark mode bukan pilihan gaya — ini adalah keputusan yang didorong oleh kebutuhan pengguna yang sangat spesifik. Background gelap mengurangi eye strain saat membaca gambar medis berjam-jam, dan konsisten dengan standar workstation DICOM yang sudah ada.`,
        features: [
          { icon: '👁️', name: 'Eye strain minimal', desc: 'Background gelap mengurangi kelelahan mata saat membaca studi berjam-jam di ruang yang digelapkan.' },
          { icon: '🖼️', name: 'Kontras gambar optimal', desc: 'Interface gelap tidak berkompetisi dengan brightness gambar DICOM, detail lebih mudah terlihat.' },
          { icon: '⚙️', name: 'Konsisten dengan standar industri', desc: 'Selaras dengan INFINITT, PSP, dan standar workstation radiologi profesional.' },
          { icon: '✅', name: 'Validated by users', desc: 'Bukan asumsi tim — keputusan ini langsung dikonfirmasi oleh radiologist di lapangan.' }
        ]
      }
    ]
  },
  {
    id: 'airis-worklist',
    num: '02',
    tag: 'core',
    tagLabel: 'Core Module',
    title: 'AIRIS Worklist',
    desc: 'Pusat kendali pembacaan radiologi — dari antrean studi hingga laporan yang disetujui.',
    sections: [
      {
        title: 'Pengguna AIRIS Worklist',
        body: `AIRIS Worklist digunakan oleh beberapa peran dengan hak akses yang berbeda. Setiap peran punya kewenangan tersendiri dalam alur pembacaan studi — dari mereview gambar hingga menyetujui laporan.`,
        image: {
          src: 'airis_worklist_role_access.png',
          alt: 'Peran dan hak akses pengguna AIRIS Worklist'
        }
      },
      {
        body: `AIRIS Worklist adalah halaman pertama yang dilihat radiolog saat bekerja. Di sinilah semua studi masuk, diurutkan berdasarkan prioritas, dan siap dibaca. Satu halaman untuk memantau seluruh alur — dari studi baru masuk hingga laporan selesai disetujui.`,
        image: {
          src: 'airis_worklist.png',
          alt: 'Komponen utama AIRIS Worklist — sidebar, filter, tabel worklist, study preview, dan panel Expertise & AI Explanation',
          caption: 'Lima komponen utama tampilan AIRIS Worklist'
        }
      },
      {
        title: 'Memahami status studi',
        body: `Setiap studi melewati empat status yang mencerminkan posisinya dalam alur kerja klinis — dari gambar masuk hingga laporan final.`,
        features: [
          { icon: '🆕', name: 'Examined', desc: 'Status awal setelah studi masuk ke worklist. Studi berhasil diterima oleh PACS/RIS dan radiologist atau PPDS mulai melakukan review terhadap gambar medis.' },
          { icon: '✍️', name: 'Transcribed', desc: 'Laporan mulai dibuat tapi belum disahkan. PPDS atau radiologist sudah mengisi bagian Reading dan Conclusion — sebagian atau seluruhnya.' },
          { icon: '✅', name: 'Approved', desc: 'Laporan telah diverifikasi dan disahkan. Hasil pembacaan sudah direview dan radiologist yang berwenang telah memberikan approval.' },
          { icon: '🔄', name: 'Addendum Approved', desc: 'Laporan yang sudah Approved mengalami revisi atau penambahan informasi — misalnya koreksi diagnosis atau klarifikasi hasil. Bisa dilakukan maksimal 5 kali dan tercatat dalam penilaian kinerja radiolog.' }
        ],
        callout: {
          type: 'info',
          label: 'Alur status studi',
          text: 'Examined → Transcribed → Approved → Addendum Approved.'
        }
      },
      {
        title: 'Menulis laporan (Expertise)',
        body: `Panel Expertise memungkinkan radiolog untuk membaca, menulis, mengubah, hingga menyetujui laporan hasil pemeriksaan secara langsung — tanpa perlu berpindah halaman. Semua dilakukan dalam satu panel di bagian bawah worklist.`,
        image: {
          src: 'expertise.png',
          alt: 'Panel Expertise di AIRIS Worklist — pilih studi, template, isi Reading & Conclusion, approver, lalu Print/Save/Share',
          caption: 'Alur penulisan laporan pada panel Expertise'
        },
        features: [
          { icon: '1️⃣', name: 'Pilih studi', desc: 'Pilih studi dengan status Examined.' },
          { icon: '2️⃣', name: 'Pilih template', desc: 'Pilih template yang sesuai melalui folder template yang tersedia untuk mempercepat proses penulisan.' },
          { icon: '3️⃣', name: 'Isi Reading & Conclusion', desc: 'Reading untuk temuan detail, Conclusion untuk kesimpulan singkat yang jelas.' },
          { icon: '4️⃣', name: 'Pilih approver', desc: 'Approved 1 sudah terisi nama radiologist sesuai user yang digunakan. Pilih Approved 2 yang akan melakukan proses review terhadap expertise.' },
          { icon: '🖨️', name: 'Print', desc: 'Untuk mencetak hasil expertise.' },
          { icon: '💾', name: 'Save', desc: 'Untuk menyimpan expertise, baik yang masih dalam proses maupun yang telah selesai ditulis — status berubah menjadi Transcribed.' },
          { icon: '🔗', name: 'Share', desc: 'Untuk membagikan hasil scan dari modalitas kepada pihak terkait.' }
        ]
      },
      {
        title: 'AI Explanation',
        body: `Tab AI Explanation memudahkan pengguna untuk melihat hasil dari AI module secara langsung pada studi yang dipilih. Pengguna juga dapat memberikan feedback terhadap hasil AI yang ditampilkan — apakah hasilnya sesuai atau perlu dikoreksi.`,
        image: {
          src: 'AI-explanation.png',
          alt: 'Tab AI Explanation di AIRIS Worklist — AI Module, hasil AI Explanation, Radiologist Feedback, dan reaksi Like/Unlike',
          caption: 'Komponen tab AI Explanation'
        },
        features: [
          { icon: '🤖', name: 'AI Module', desc: 'Pada bagian ini, radiologist dapat memilih modul AI untuk dianalisa.' },
          { icon: '📊', name: 'AI Explanation', desc: 'Section ini menampilkan hasil analisis otomatis dari AI terhadap image/studi yang dipilih. Tujuannya memberikan decision support, bukan pengganti diagnosis.' },
          { icon: '✍️', name: 'Radiologist Feedback', desc: 'Bagian ini digunakan oleh radiolog untuk memberikan tanggapan terhadap hasil analisis AI.' },
          { icon: '👍', name: 'Reaction Feedback (Like/Unlike)', desc: 'Radiolog dapat memberikan reaksi cepat terhadap hasil analisis AI. Like (👍) menandakan hasil dinilai sesuai atau membantu, Unlike (👎) menandakan hasil kurang sesuai atau perlu diperbaiki.' }
        ]
      },
      {
        title: 'Glosarium',
        body: `Istilah-istilah yang sering muncul di AIRIS Worklist.`,
        glossary: [
          { term: 'Worklist', def: 'Daftar studi radiologi yang masuk ke sistem dan siap dibaca oleh radiolog.' },
          { term: 'Smart Queue', def: 'Sistem pengurutan otomatis yang menampilkan studi berdasarkan urgensi klinis, bukan sekadar waktu masuk.' },
          { term: 'Urgency Score', def: 'Skor 1-3 yang dihasilkan AI untuk menilai seberapa mendesak sebuah studi perlu dibaca. Semakin besar angkanya, semakin kritis.' },
          { term: 'Stat', def: 'Prioritas tertinggi — studi yang harus dibaca segera karena kondisi pasien kritis.' },
          { term: 'High', def: 'Prioritas tinggi — studi yang perlu dibaca lebih cepat dari antrian normal.' },
          { term: 'Routine', def: 'Prioritas standar — studi reguler tanpa urgensi khusus.' },
          { term: 'Examined', def: 'Status awal saat studi masuk ke worklist dan mulai direview.' },
          { term: 'Transcribed', def: 'Laporan sudah mulai ditulis oleh PPDS atau radiolog, belum disahkan.' },
          { term: 'Approved', def: 'Laporan telah diverifikasi dan disahkan oleh radiolog yang berwenang.' },
          { term: 'Addendum Approved', def: 'Revisi laporan setelah Approved. Bisa dilakukan maksimal 5 kali dan tercatat dalam penilaian kinerja.' },
          { term: 'Expertise', def: 'Panel untuk menulis, menyimpan, dan menyetujui laporan radiologi langsung dari worklist.' },
          { term: 'Reading', def: 'Bagian laporan yang berisi temuan detail hasil analisis gambar medis.' },
          { term: 'Conclusion', def: 'Bagian laporan yang berisi kesimpulan singkat dan representatif dari hasil pembacaan.' },
          { term: 'Accession Number', def: 'Nomor unik yang mengidentifikasi setiap permintaan pemeriksaan dalam sistem radiologi.' },
          { term: 'Modality', def: 'Jenis alat imaging yang digunakan — CR (X-Ray), CT, MRI, US (Ultrasound), dll.' }
        ]
      }
    ]
  },
  {
    id: 'viewer',
    num: '03',
    tag: 'core',
    tagLabel: 'Core Module',
    title: 'AIRIS Viewer',
    desc: 'Ruang baca gambar medis — tempat interpretasi klinis terjadi.',
    sections: [
      {
        title: 'Pengguna AIRIS Viewer',
        body: `AIRIS Viewer digunakan oleh beberapa peran dengan hak akses yang berbeda. Setiap peran punya kewenangan tersendiri dalam membaca dan menginterpretasi gambar medis.`,
        image: {
          src: 'airis_viewer_role_access.png',
          alt: 'Peran dan hak akses pengguna AIRIS Viewer'
        }
      },
      {
        title: 'Tiga zona viewer',
        body: `AIRIS Viewer dibagi menjadi tiga area utama. Memahami layout ini adalah kunci untuk bekerja efisien.`,
        image: {
          src: 'viewer.png',
          alt: 'Tiga zona utama AIRIS Viewer — panel kiri, viewport tengah, dan panel kanan'
        },
        features: [
          { icon: '◀️', name: 'Panel kiri — Related Study', desc: 'Navigasi antar studi dan series milik pasien yang sama. Bandingkan studi lama dengan yang baru.' },
          { icon: '🖥️', name: 'Tengah — Viewport', desc: 'Canvas utama tempat gambar DICOM ditampilkan. Bisa split menjadi beberapa view sekaligus (2, 3, 4, atau MPR).' },
          { icon: '▶️', name: 'Panel kanan — Tools & AI', desc: 'Segmentasi, pengukuran, captured image, expertise, dan AI explanation — semua ada di sini.' }
        ]
      },
      {
        title: 'Tools yang paling sering dipakai',
        body: `Toolbar di bagian atas berisi puluhan tools, tapi ini yang paling sering digunakan sehari-hari.`,
        features: [
          { icon: '🌗', name: 'Window Level', desc: 'Atur brightness dan kontras gambar untuk melihat detail jaringan yang berbeda.' },
          { icon: '🔍', name: 'Zoom & Pan', desc: 'Perbesar area tertentu, geser gambar. Scroll mouse untuk navigasi antar slice.' },
          { icon: '📐', name: 'Measurement tools', desc: 'Length, angle, bidirectional, dan tools khusus seperti CTR (Cardiothoracic Ratio) dan Limb Length.' },
          { icon: '🔲', name: 'Layout', desc: 'Ganti tampilan: single view, two/four view, MPR untuk rekonstruksi multiplanar.' }
        ]
      },
      {
        title: 'AI overlay & segmentasi',
        body: `AIRIS Viewer menampilkan hasil AI langsung di atas gambar sebagai overlay berwarna. Untuk chest X-ray, tampil segmentasi paru, jantung, dan mediastinum — lengkap dengan nilai CTR otomatis.`,
        callout: {
          type: 'tip',
          label: 'AI-powered',
          text: 'Segmentasi bisa ditambah manual melalui tools di panel kanan: brush, eraser, threshold, hingga one-click segment. Hasil segmentasi bisa diedit dan disimpan.'
        }
      },
      {
        title: 'Buat laporan langsung dari viewer',
        body: `Panel Expertise tersedia di panel kanan viewer — tidak perlu kembali ke worklist untuk menulis laporan. Alurnya sama: pilih template, isi Reading dan Conclusion, lalu Save atau Approve.`,
        image: {
          src: 'expertise_viewer.png',
          alt: 'Panel Expertise untuk membuat laporan langsung dari AIRIS Viewer'
        }
      },
      {
        title: 'Glosarium',
        body: `Istilah teknis yang sering ditemui saat menggunakan AIRIS Viewer.`,
        glossary: [
          { term: 'DICOM', def: 'Digital Imaging and Communications in Medicine — format standar file gambar medis yang digunakan di seluruh dunia.' },
          { term: 'Viewport', def: 'Area canvas utama di tengah viewer tempat gambar medis ditampilkan dan dianalisis.' },
          { term: 'Window Level (W/L)', def: 'Pengaturan brightness dan kontras gambar untuk memperlihatkan detail jaringan yang berbeda.' },
          { term: 'Slice', def: 'Satu potongan gambar dalam satu seri — misalnya slice ke-12 dari total 23 potongan CT scan.' },
          { term: 'Series', def: 'Kelompok gambar dalam satu studi yang diambil dengan pengaturan atau sudut yang sama.' },
          { term: 'MPR', def: 'Multi-Planar Reconstruction — fitur untuk melihat gambar dari berbagai sudut (axial, sagital, coronal) sekaligus.' },
          { term: 'Segmentasi', def: 'Proses menandai atau memisahkan area tertentu pada gambar medis — bisa dilakukan manual atau otomatis oleh AI.' },
          { term: 'Overlay', def: 'Lapisan visual yang ditampilkan di atas gambar DICOM — misalnya hasil segmentasi AI berupa warna transparan.' },
          { term: 'CTR', def: 'Cardiothoracic Ratio — rasio lebar jantung terhadap lebar thorax. Nilai di atas 0.5 mengindikasikan kardiomegali.' },
          { term: 'Anotasi', def: 'Tanda atau keterangan yang ditambahkan pada gambar medis untuk menandai area tertentu.' },
          { term: 'Pan', def: 'Menggeser posisi gambar di layar tanpa mengubah zoom.' },
          { term: 'ROI', def: 'Region of Interest — area tertentu pada gambar yang dipilih untuk dianalisis lebih detail.' },
          { term: 'HU', def: 'Hounsfield Unit — satuan untuk mengukur densitas jaringan pada CT scan.' },
          { term: 'Related Study', def: 'Studi-studi sebelumnya milik pasien yang sama, ditampilkan di panel kiri untuk perbandingan.' }
        ]
      }
    ]
  },
  {
    id: 'radiology-worklist',
    num: '04',
    tag: 'core',
    tagLabel: 'Core Module',
    title: 'Radiology Worklist',
    desc: 'Antarmuka operasional radiografer — dari order masuk hingga pasien siap difoto.',
    sections: [
      {
        title: 'Pengguna Radiology Worklist',
        body: `Radiology Worklist digunakan oleh beberapa peran dengan hak akses yang berbeda. Setiap peran punya kewenangan tersendiri dalam alur operasional pemeriksaan.`,
        image: {
          src: 'radiology_worklist_role_access.png',
          alt: 'Peran dan hak akses pengguna Radiology Worklist'
        }
      },
      {
        title: 'Ini berbeda dari AIRIS Worklist',
        body: `Kalau AIRIS Worklist adalah milik radiolog untuk membaca, Radiology Worklist adalah milik radiografer untuk operasional. Di sini order dari SIMRS masuk, pasien di-check-in, dan data diteruskan ke modalitas.`,
        image: {
          src: 'rad_worklist.png',
          alt: 'Komponen utama Radiology Worklist — filter, action button, dan tabel worklist'
        },
        features: [
          { icon: '🔎', name: 'Filter', desc: 'Membantu pengguna menyaring data berdasarkan kategori tertentu sehingga mempermudah navigasi dalam jumlah data yang besar.' },
          { icon: '🚪', name: 'Action button', desc: 'Check in ketika menandai bahwa pasien telah datang dan siap untuk menjalani pemeriksaan.' },
          { icon: '📋', name: 'Tabel radiology worklist', desc: 'Daftar studi pasien dari order masuk hingga pasien siap difoto untuk pemeriksaan.' }
        ]
      },
      {
        callout: {
          type: 'info',
          label: 'Alur kerja radiografer',
          text: 'Order masuk dari SIMRS → muncul di Radiology Worklist → radiografer verifikasi & check-in pasien → data dikirim ke modalitas → pemeriksaan dilakukan → gambar otomatis masuk ke AIRIS Worklist dan siap dibaca radiolog.'
        }
      },
      {
        title: 'Status pasien di Radiology Worklist',
        body: `Berbeda dengan status studi di AIRIS Worklist, status di sini mencerminkan kehadiran fisik pasien.`,
        features: [
          { icon: '📅', name: 'Schedule', desc: 'Order sudah masuk dari SIMRS, pasien belum datang.' },
          { icon: '✅', name: 'Arrived', desc: 'Pasien sudah check-in di fasilitas radiologi, siap diperiksa.' },
          { icon: '🏁', name: 'Completed', desc: 'Pemeriksaan selesai, gambar sudah dikirim ke AIRIS.' },
          { icon: '❌', name: 'Canceled', desc: 'Pemeriksaan dibatalkan.' }
        ]
      },
      {
        title: 'Aksi utama yang perlu diketahui',
        body: `Tiga aksi paling penting di Radiology Worklist.`,
        features: [
          { icon: '🚪', name: 'Check-in', desc: 'Tandai pasien sudah datang. Status berubah dari Schedule → Arrived.' },
          { icon: '❌', name: 'Cancel', desc: 'Batalkan pemeriksaan. Status berubah dari Arrived → Canceled.' },
          { icon: '📥', name: 'Export Excel', desc: 'Unduh data worklist untuk keperluan pelaporan atau rekap.' }
        ]
      },
      {
        title: 'Glosarium',
        body: `Istilah yang sering digunakan dalam alur kerja Radiology Worklist.`,
        glossary: [
          { term: 'Radiology Worklist', def: 'Daftar order pemeriksaan yang masuk dari SIMRS, dikelola oleh radiografer untuk proses operasional.' },
          { term: 'SIMRS', def: 'Sistem Informasi Manajemen Rumah Sakit — sistem yang mengirimkan order pemeriksaan ke AIRIS.' },
          { term: 'RIS', def: 'Radiology Information System — sistem yang mengelola scheduling dan order pemeriksaan radiologi.' },
          { term: 'Order', def: 'Permintaan pemeriksaan radiologi yang dikirim oleh dokter melalui SIMRS.' },
          { term: 'Check-in', def: 'Proses menandai bahwa pasien sudah datang dan siap menjalani pemeriksaan. Status berubah dari Schedule ke Arrived.' },
          { term: 'Schedule', def: 'Status awal saat order masuk dari SIMRS — pasien belum datang ke fasilitas.' },
          { term: 'Arrived', def: 'Status setelah pasien check-in — pasien sudah ada di fasilitas radiologi dan siap diperiksa.' },
          { term: 'Completed', def: 'Status setelah pemeriksaan selesai — gambar sudah dikirim ke AIRIS.' },
          { term: 'Canceled', def: 'Status pemeriksaan yang dibatalkan.' },
          { term: 'Modalitas', def: 'Perangkat imaging yang melakukan pemeriksaan — CT scanner, MRI, X-Ray, Ultrasound, dll.' },
          { term: 'Radiografer', def: 'Tenaga teknis radiologi yang bertanggung jawab mengoperasikan perangkat imaging dan memproses order.' },
          { term: 'Schedule Date', def: 'Tanggal yang dijadwalkan untuk pemeriksaan berlangsung.' },
          { term: 'Arrived Date', def: 'Tanggal aktual pasien datang dan check-in di fasilitas radiologi.' },
          { term: 'Technician', def: 'Radiografer yang bertanggung jawab melakukan proses scan pada pasien.' }
        ]
      }
    ]
  },
  {
    id: 'statistic-dashboard',
    num: '05',
    tag: 'support',
    tagLabel: 'Supporting Module',
    title: 'Statistic Dashboard',
    desc: 'Gambaran besar performa layanan radiologi — untuk manajemen dan kepala radiologi.',
    sections: [
      {
        title: 'Pengguna Statistic Dashboard',
        body: `Statistic Dashboard digunakan oleh beberapa peran dengan hak akses yang berbeda. Setiap peran punya kewenangan tersendiri dalam memantau performa layanan radiologi.`,
        image: {
          src: 'airis_statisticdashboard_role_access.png',
          alt: 'Peran dan hak akses pengguna Statistic Dashboard'
        }
      },
      {
        body: `Statistic Dashboard punya tiga tab — masing-masing menjawab pertanyaan yang berbeda. Mau lihat detail per studi? Ada. Mau lihat gambaran besar dalam bentuk dashboard? Ada juga.`,
        features: [
          { icon: '📋', name: 'Performance', desc: 'Menampilkan perjalanan setiap studi secara detail. Berapa lama waktu yang dihabiskan tiap tahapan, siapa yang mengerjakan, dan di mana kendala prosesnya.' },
          { icon: '📊', name: 'Dashboard', desc: 'Ringkasan visual yang langsung bisa dibaca sekilas — digunakan radiographer atau radiologist untuk bahan rapat atau monitoring harian.' },
          { icon: '📝', name: 'Activity Log', desc: 'Menampilkan list rekam jejak semua aktivitas di sistem.' }
        ]
      },
      {
        title: 'Tab Performance',
        body: `Kenapa ya terkadang sebuah laporan pasien lama selesai? Bagaimana evaluasi performa tim bulan ini? Semua ditampilkan disini.

Mulai dari lacak perjalanan studi (dari studi masuk sampai laporan selesai), berapa lama tiap proses check-in, pembacaan, penulisan laporan, sampai approval, dan evaluasi performa tim.`
      },
      {
        image: {
          src: 'table_performance.png',
          alt: 'Tabel data performa per studi di Tab Performance'
        }
      },
      {
        callout: {
          type: 'info',
          label: 'Tips',
          text: 'Filter dulu datanya — by institusi, lokasi, modality, atau approver — baru export ke Excel kalau mau analisis lebih dalam di luar sistem.'
        }
      },
      {
        body: `Pada statistic dashboard juga menampilkan data detail terkait TAT. Mengukur TAT per studi. Ini angka yang paling sering ditanya manajemen.`,
        image: {
          src: 'TAT.png',
          alt: 'Visualisasi Turnaround Time (TAT) per tahapan studi di Tab Performance'
        }
      },
      {
        title: 'Tab Dashboard',
        body: `Halaman dashboard merupakan tampilan ringkasan (overview) dari data performa pada sistem AIRIS PACS. Halaman ini menyajikan informasi dalam bentuk grafik dan indikator utama untuk memudahkan pengguna dalam melakukan monitoring dan analisis secara cepat.`,
        image: {
          src: 'dashboard.png',
          alt: 'Tampilan ringkasan Tab Dashboard — Summary, Ranking, grafik analitik, dan monitoring TAT'
        }
      },
      {
        title: 'Summary',
        features: [
          { icon: '📋', name: 'Card Study', desc: 'Menampilkan total jumlah pemeriksaan (study) yang tercatat dalam periode waktu yang dipilih.' },
          { icon: '⏱️', name: 'Card Employee Performance (Total T.A.T)', desc: 'Menunjukkan total waktu penyelesaian pekerjaan (Turn Around Time/TAT) oleh tenaga medis (radiolog dan teknisi), mulai dari proses awal hingga selesai.' },
          { icon: '🩻', name: 'Card Modality', desc: 'Menampilkan jumlah pemeriksaan berdasarkan jenis modality (misalnya MR, XR, CT, USG), sehingga dapat diketahui distribusi penggunaan alat radiologi.' }
        ]
      },
      {
        title: 'Ranking',
        features: [
          { icon: '🏆', name: 'Top 5 Modality', desc: 'Menampilkan peringkat 5 modality dengan jumlah pemeriksaan terbanyak dalam periode tertentu.' },
          { icon: '📍', name: 'Top 5 Location', desc: 'Menampilkan 5 lokasi atau departemen pada rumah sakit (misalnya IGD, ICU, dll) dengan jumlah pemeriksaan tertinggi.' },
          { icon: '💳', name: 'Guarantor', desc: 'Menampilkan distribusi penjamin (misalnya BPJS, asuransi, umum) dalam bentuk grafik untuk melihat proporsi sumber pembiayaan pasien.' }
        ]
      },
      {
        title: 'Analitik Grafik',
        features: [
          { icon: '📈', name: 'Top Accumulated T.A.T', desc: 'Menampilkan akumulasi waktu penyelesaian (TAT) berdasarkan tahapan proses seperti Check In, Completed, Transcribed, dan Approved, serta perbandingan antar periode (misalnya bulan ini vs bulan sebelumnya).' },
          { icon: '🚦', name: 'Priority', desc: 'Menampilkan distribusi jumlah pemeriksaan berdasarkan tingkat prioritas (Stat, High, Medium, Routine), termasuk perbandingan antar periode.' }
        ]
      },
      {
        title: 'Monitoring',
        features: [
          { icon: '👨‍⚕️', name: 'Total T.A.T of Radiologist', desc: 'Menampilkan performa radiologis berdasarkan waktu pengerjaan, mulai dari proses transcribed hingga approved, beserta total waktu yang dibutuhkan.' },
          { icon: '🧑‍🔬', name: 'Total T.A.T of Technician', desc: 'Menampilkan performa radiografer berdasarkan waktu pengerjaan dari check-in hingga completed, serta total waktu keseluruhan.' }
        ]
      },
      {
        title: 'Tab Activity Log',
        body: `Halaman Activity Log digunakan untuk menampilkan riwayat aktivitas dan perpindahan data yang terjadi di dalam sistem AIRIS. Halaman ini membantu khususnya admin melakukan monitoring, audit, dan troubleshooting terhadap proses integrasi serta alur data radiologi.`,
        image: {
          src: 'activity_log.png',
          alt: 'Tampilan Tab Activity Log — filter, tabel aktivitas, dan rekam jejak data sistem AIRIS'
        }
      },
      {
        title: 'Filter',
        body: `Filter digunakan untuk mempercepat pencarian aktivitas tertentu berdasarkan:`,
        features: [
          { icon: '🧑', name: 'Patient Name', desc: 'Mencari log berdasarkan nama pasien.' },
          { icon: '🔢', name: 'Accession Number', desc: 'Mencari log berdasarkan nomor accession/studi.' },
          { icon: '🏷️', name: 'Event Type', desc: 'Menyaring log berdasarkan jenis aktivitas atau event yang terjadi.' }
        ]
      },
      {
        title: 'Table',
        body: `Menampilkan daftar aktivitas yang tercatat dalam sistem, meliputi: patient name, accession number, event type, dan timestamp.`
      },
      {
        callout: {
          type: 'info',
          label: 'Tujuan',
          text: 'Memungkinkan admin atau tim support melacak perjalanan data, memverifikasi proses integrasi, dan mengidentifikasi sumber masalah ketika terjadi kendala pada workflow radiologi.'
        }
      },
      {
        title: 'Glosarium',
        body: `Istilah yang sering muncul di Statistic Dashboard.`,
        glossary: [
          { term: 'Statistic Dashboard', def: 'Modul yang menyajikan data performa layanan radiologi — untuk monitoring, audit, dan pengambilan keputusan manajemen.' },
          { term: 'Tab Performance', def: 'Tab yang menampilkan perjalanan setiap studi secara detail, termasuk waktu per tahapan dan evaluasi performa tim.' },
          { term: 'Tab Dashboard', def: 'Tab berisi ringkasan visual (overview) data performa dalam bentuk grafik dan indikator utama untuk monitoring cepat.' },
          { term: 'Activity Log', def: 'Riwayat aktivitas dan perpindahan data di sistem AIRIS — dipakai admin untuk monitoring, audit, dan troubleshooting.' },
          { term: 'TAT (Turnaround Time)', def: 'Total waktu penyelesaian pekerjaan dari proses awal hingga selesai. Metrik utama efisiensi radiologi yang paling sering ditanya manajemen.' },
          { term: 'Bottleneck', def: 'Titik dalam alur kerja di mana proses paling sering macet atau melambat, sehingga memperlama penyelesaian studi.' },
          { term: 'Modality', def: 'Jenis alat imaging yang digunakan untuk pemeriksaan — misalnya MR, XR, CT, dan USG.' },
          { term: 'Guarantor', def: 'Penjamin biaya pemeriksaan pasien — misalnya BPJS, asuransi, atau umum.' },
          { term: 'Top 5 Modality', def: 'Peringkat 5 modality dengan jumlah pemeriksaan terbanyak dalam periode tertentu.' },
          { term: 'Top 5 Location', def: 'Peringkat 5 lokasi atau departemen rumah sakit (misalnya IGD, ICU) dengan jumlah pemeriksaan tertinggi.' },
          { term: 'Top Accumulated T.A.T', def: 'Akumulasi waktu penyelesaian berdasarkan tahapan proses (Check In, Completed, Transcribed, Approved) beserta perbandingan antar periode.' },
          { term: 'Priority', def: 'Tingkat urgensi pemeriksaan — Stat, High, Medium, atau Routine.' },
          { term: 'Radiologist', def: 'Dokter spesialis radiologi yang membaca gambar dan membuat laporan. TAT-nya dihitung dari transcribed hingga approved.' },
          { term: 'Technician', def: 'Radiografer yang mengoperasikan perangkat imaging. TAT-nya dihitung dari check-in hingga completed.' },
          { term: 'Accession Number', def: 'Nomor unik yang mengidentifikasi setiap permintaan pemeriksaan/studi dalam sistem radiologi.' },
          { term: 'Event Type', def: 'Jenis aktivitas atau event yang tercatat di Activity Log — digunakan sebagai filter pencarian log.' },
          { term: 'Timestamp', def: 'Penanda waktu kapan sebuah aktivitas terjadi dan tercatat di sistem.' },
          { term: 'Audit Trail', def: 'Rekam jejak lengkap seluruh aktivitas sistem yang bisa ditelusuri untuk keperluan investigasi atau audit.' }
        ]
      }
    ]
  },
  {
    id: 'ai-modules',
    num: '06',
    tag: 'support',
    tagLabel: 'Supporting Module',
    title: 'AI Modules',
    desc: 'Kecerdasan buatan yang bekerja di balik layar — membantu radiolog lebih cepat, lebih akurat.',
    sections: [
      {
        title: 'Pengguna AI Modules',
        body: `AI Modules digunakan oleh beberapa peran dengan hak akses yang berbeda. Setiap peran punya kewenangan tersendiri dalam mengakses dan memanfaatkan hasil analisis AI.`,
        image: {
          src: 'airis_AImodule_role_access.png',
          alt: 'Peran dan hak akses pengguna AI Modules'
        }
      },
      {
        title: 'AI sebagai asisten, bukan pengganti',
        body: `AI memberikan analisis awal, urgency score, dan segmentasi radiolog yang memvalidasi, mengoreksi, dan mengesahkan. Tidak ada keputusan klinis yang dibuat sepenuhnya oleh sistem. Radiolog tetap menjadi otoritas tunggal dalam diagnosis.`,
        image: {
          src: 'AI_module.png',
          alt: 'Halaman AI Modules – Settings: navigasi menu, daftar modul, konfigurasi, dan detail modul AI'
        }
      },
      {
        title: 'AI Modules – Settings',
        body: `Halaman AI Modules – Settings digunakan untuk mengelola konfigurasi, status, dan pengaturan modul AI yang tersedia dalam sistem AIRIS PACS. Pada halaman ini, pengguna dapat mengaktifkan atau non-aktifkan otomatisasi AI serta melihat detail informasi dari setiap modul.`
      },
      {
        title: '1. Panel Daftar Modul (Sidebar Kiri)',
        body: `Di sisi kiri terdapat daftar kategori dan modul AI. Pengguna dapat memilih modul tertentu untuk melihat detail konfigurasi dan statusnya.`,
        features: [
          { icon: '🫁', name: 'CR / CXR', desc: 'Kategori modul AI untuk pemeriksaan radiografi / chest X-ray.' },
          { icon: '🧠', name: 'CT', desc: 'Mencakup modul Brain Hemorrhage, Kidney Stones, dan Lung Nodules.' }
        ]
      },
      {
        title: '2. AI Modules States and Configurations',
        body: `Bagian ini menampilkan pengaturan utama dari modul AI yang dipilih.`,
        features: [
          { icon: '🔄', name: 'Auto-generate AI (Toggle ON/OFF)', desc: 'Jika diaktifkan, sistem akan secara otomatis menjalankan modul AI untuk setiap aktivitas/studi yang masuk tanpa perlu trigger manual.' }
        ],
        callout: {
          type: 'tip',
          label: 'Deskripsi',
          text: 'AI is generated automatically for all users activities.'
        }
      },
      {
        title: '3. Description (Informasi Modul AI)',
        body: `Bagian ini menampilkan detail dari modul AI yang dipilih, meliputi:`,
        features: [
          { icon: '🏷️', name: 'AI Module\u2019s Name', desc: 'Nama modul AI (contoh: CXR).' },
          { icon: '✅', name: 'Status', desc: 'Status langganan modul. Subscribed berarti modul aktif dan dapat digunakan.' },
          { icon: 'ℹ️', name: 'Informasi Tambahan', desc: 'Notifikasi bahwa modul dasar aktif secara default dan dapat dihentikan (unsubscribe) jika diperlukan.' },
          { icon: '📄', name: 'License Type', desc: 'Jenis lisensi modul (contoh: Free).' }
        ]
      },
      {
        title: 'AI Job Management',
        body: `Halaman AI Job Management digunakan untuk memantau dan mengelola proses eksekusi modul AI pada setiap pemeriksaan. Halaman ini menampilkan informasi detail terkait status, performa, serta hasil dari setiap job AI.`,
        image: {
          src: 'AI_job.png',
          alt: 'Halaman AI Job Management: fitur filter dan tabel job AI'
        }
      },
      {
        title: 'A. Fitur Filter',
        body: `Pada bagian atas halaman terdapat fitur filter yang digunakan untuk menyaring data, meliputi:`,
        features: [
          { icon: '📅', name: 'Check In Time Date', desc: 'Menentukan rentang tanggal berdasarkan waktu check-in.' },
          { icon: '🩻', name: 'Modality', desc: 'Memfilter berdasarkan jenis pemeriksaan.' },
          { icon: '🤖', name: 'AI Module', desc: 'Memilih modul AI yang ingin ditampilkan.' },
          { icon: '🚦', name: 'Status', desc: 'Memfilter berdasarkan status job: In Queue, In Process, Completed, Failed, dan Canceled.' },
          { icon: '📊', name: 'Excel', desc: 'Digunakan untuk mengekspor data ke dalam format Excel.' }
        ]
      },
      {
        title: 'B. Tabel AI Job',
        body: `Tabel AI Job menampilkan informasi detail setiap proses AI.`
      },
      {
        title: 'Informasi Dasar',
        features: [
          { icon: '🆔', name: 'Jobs ID', desc: 'Nomor unik dari job AI.' },
          { icon: '👤', name: 'Patient ID', desc: 'Identitas pasien.' },
          { icon: '📝', name: 'Patient Name', desc: 'Nama pasien.' },
          { icon: '🩻', name: 'Modality', desc: 'Jenis pemeriksaan.' },
          { icon: '🤖', name: 'AI Module', desc: 'Modul AI yang digunakan.' }
        ]
      },
      {
        title: 'Informasi Waktu Proses',
        features: [
          { icon: '⏱️', name: 'Check In Time', desc: 'Waktu saat proses AI dimulai.' },
          { icon: '✅', name: 'Completed Time', desc: 'Waktu saat proses AI selesai.' },
          { icon: '⏳', name: 'Waiting Time', desc: 'Lama waktu job berada dalam antrian sebelum diproses.' },
          { icon: '🕒', name: 'Total Running Time', desc: 'Total durasi proses AI berjalan.' }
        ]
      },
      {
        title: 'Informasi Status dan Performa',
        body: `Status proses AI:`,
        features: [
          { icon: '🟢', name: 'Completed', desc: 'Proses selesai dengan berhasil.' },
          { icon: '🔴', name: 'Failed', desc: 'Proses gagal.' },
          { icon: '🟡', name: 'In Queue', desc: 'Dalam antrian.' },
          { icon: '🔵', name: 'In Process', desc: 'Sedang diproses.' },
          { icon: '⚪', name: 'Canceled', desc: 'Proses dibatalkan.' },
          { icon: '💻', name: 'Avg CPU/GPU', desc: 'Menampilkan rata-rata penggunaan resource (CPU/GPU) selama proses AI berjalan.' },
          { icon: '⭐', name: 'Priority', desc: 'Menunjukkan tingkat prioritas job (jika tersedia).' }
        ]
      },
      {
        title: 'Informasi Error dan Aksi',
        features: [
          { icon: '⚠️', name: 'Error Code and Message', desc: 'Menampilkan pesan kesalahan apabila proses AI gagal. Informasi ini dapat digunakan untuk analisis dan troubleshooting.' },
          { icon: '🔧', name: 'Action', desc: 'Menyediakan tombol aksi untuk melihat detail tambahan atau melakukan tindakan tertentu pada job AI.' }
        ]
      },
      {
        title: 'Analytics & Feedback',
        body: `Dashboard analitik untuk memantau performa dan kualitas hasil AI Module yang digunakan di AIRIS. Dashboard ini membantu admin, tim produk, atau tim AI mengevaluasi bagaimana model AI bekerja berdasarkan volume penggunaan, feedback radiolog, performa sistem, serta akurasi output yang dihasilkan.`,
        image: {
          src: 'analytics.png',
          alt: 'Dashboard Analytics & Feedback: overview metrics, feedback summary, dan performa komponen AI'
        }
      },
      {
        title: 'Tujuan',
        features: [
          { icon: '📈', name: 'Memantau Penggunaan', desc: 'Memantau tingkat penggunaan AI Module.' },
          { icon: '🎯', name: 'Mengukur Performa', desc: 'Mengukur performa dan kualitas hasil AI.' },
          { icon: '🔍', name: 'Identifikasi Feedback Negatif', desc: 'Mengidentifikasi area yang sering mendapatkan feedback negatif dari radiolog.' },
          { icon: '✅', name: 'Evaluasi Akurasi', desc: 'Mengevaluasi akurasi dan efektivitas setiap komponen AI.' }
        ]
      },
      {
        title: 'Komponen Utama Dashboard'
      },
      {
        title: 'A. AI Module Selector & Period Filter',
        body: `Digunakan untuk memilih AI Module yang ingin dianalisis (misalnya Brain Hemorrhage, Lung Nodule, Kidney, dll.) serta periode waktu analisis.`,
        callout: {
          type: 'tip',
          label: 'Tujuan',
          text: 'Memungkinkan evaluasi performa per AI Module dan rentang waktu tertentu.'
        }
      },
      {
        title: 'B. Overview Metrics',
        body: `Menampilkan ringkasan indikator utama:`,
        features: [
          { icon: '📊', name: 'Total Cases Analyzed', desc: 'Jumlah studi yang diproses AI.' },
          { icon: '👍', name: 'Global Like Rate', desc: 'Persentase feedback positif dari pengguna.' },
          { icon: '🎮', name: 'Average GPU Memory', desc: 'Rata-rata penggunaan GPU saat inferensi.' },
          { icon: '💾', name: 'Average RAM Memory', desc: 'Rata-rata penggunaan memori sistem.' }
        ]
      },
      {
        title: 'C. Feedback Summary',
        body: `Terdiri dari dua bagian:`,
        features: [
          { icon: '🟢', name: 'Like Feedback Summary', desc: 'Distribusi feedback positif, negatif, dan tanpa feedback.' },
          { icon: '🔴', name: 'Dislike Feedback Summary', desc: 'Menampilkan area AI yang paling sering mendapatkan feedback negatif, seperti Urgency Score, AI Summary, AI Table of Findings, dan Segmentation.' }
        ]
      },
      {
        callout: {
          type: 'tip',
          label: 'Tujuan',
          text: 'Membantu mengidentifikasi bagian AI yang perlu ditingkatkan.'
        }
      },
      {
        title: 'D. Correctness Trend',
        body: `Grafik tren nilai correctness atau akurasi AI dari waktu ke waktu.`,
        callout: {
          type: 'tip',
          label: 'Tujuan',
          text: 'Memantau konsistensi kualitas model dan mendeteksi penurunan performa.'
        }
      },
      {
        title: 'E. AI Component Performance',
        body: `Menampilkan metrik spesifik untuk setiap fitur AI:`,
        features: [
          { icon: '🚦', name: 'Urgency Score', desc: 'Tingkat akurasi penilaian prioritas kasus.' },
          { icon: '📝', name: 'AI Summary', desc: 'Kualitas ringkasan otomatis yang dihasilkan AI.' },
          { icon: '📋', name: 'AI Table of Findings', desc: 'Akurasi temuan yang berhasil dideteksi AI.' },
          { icon: '🎨', name: 'AI Segmentation', desc: 'Akurasi area segmentasi dan perhitungan yang dilakukan AI.' }
        ]
      },
      {
        callout: {
          type: 'tip',
          label: 'Tujuan',
          text: 'Mengevaluasi performa setiap komponen AI secara terpisah.'
        }
      },
      {
        title: 'F. Radiologist Feedback Table',
        body: `Menampilkan daftar feedback yang diberikan radiolog terhadap hasil AI dan menyediakan insight kualitatif mengenai alasan radiolog menyukai atau mengoreksi hasil AI.`
      },
      {
        title: 'Glosarium',
        glossary: [
          { term: 'AI Module', def: 'Komponen kecerdasan buatan yang menganalisis pemeriksaan tertentu, misalnya CXR, Brain Hemorrhage, Lung Nodule, atau Kidney Stones.' },
          { term: 'Auto-generate AI', def: 'Toggle yang membuat sistem otomatis menjalankan modul AI untuk setiap studi yang masuk tanpa perlu trigger manual.' },
          { term: 'Subscribed', def: 'Status langganan modul AI yang menandakan modul aktif dan dapat digunakan.' },
          { term: 'License Type', def: 'Jenis lisensi modul AI, misalnya Free atau berbayar.' },
          { term: 'AI Job', def: 'Satu proses eksekusi modul AI terhadap sebuah pemeriksaan.' },
          { term: 'Jobs ID', def: 'Nomor unik yang mengidentifikasi setiap job AI.' },
          { term: 'Check In Time', def: 'Waktu saat proses AI mulai dijalankan.' },
          { term: 'Completed Time', def: 'Waktu saat proses AI selesai.' },
          { term: 'Waiting Time', def: 'Lama waktu job berada dalam antrian sebelum diproses.' },
          { term: 'Total Running Time', def: 'Total durasi proses AI berjalan.' },
          { term: 'In Queue', def: 'Status job yang sedang menunggu giliran untuk diproses.' },
          { term: 'In Process', def: 'Status job yang sedang dijalankan oleh modul AI.' },
          { term: 'Completed', def: 'Status job yang selesai diproses dengan berhasil.' },
          { term: 'Failed', def: 'Status job yang gagal diproses; biasanya disertai error code dan message.' },
          { term: 'Canceled', def: 'Status job yang dibatalkan sebelum selesai.' },
          { term: 'Avg CPU/GPU', def: 'Rata-rata penggunaan resource CPU/GPU selama proses AI berjalan.' },
          { term: 'Urgency Score', def: 'Skor prioritas otomatis yang dihasilkan AI untuk menunjukkan tingkat kemendesakan sebuah studi.' },
          { term: 'AI Summary', def: 'Ringkasan temuan otomatis dalam bahasa natural yang dihasilkan AI.' },
          { term: 'AI Table of Findings', def: 'Tabel temuan terstruktur yang dideteksi AI beserta probabilitasnya.' },
          { term: 'AI Segmentation', def: 'Hasil pemetaan area anatomi oleh AI yang ditampilkan sebagai overlay di atas gambar DICOM.' },
          { term: 'Inferensi', def: 'Proses ketika modul AI menjalankan model untuk menganalisis gambar dan menghasilkan output.' },
          { term: 'Like Rate', def: 'Persentase feedback positif dari pengguna terhadap hasil AI.' },
          { term: 'Correctness Trend', def: 'Grafik tren akurasi/correctness AI dari waktu ke waktu untuk memantau konsistensi kualitas model.' },
          { term: 'Radiologist Feedback', def: 'Penilaian dan catatan dari radiolog terhadap hasil AI yang dipakai tim AIRIS untuk meningkatkan akurasi model.' },
        ]
      }
    ]
  },
  {
    id: 'appendix',
    num: '07',
    tag: 'appendix',
    tagLabel: 'Appendix',
    title: 'Referensi & Glosarium',
    desc: 'Kamus istilah, design system ringkas, dan sumber daya tambahan.',
    sections: [
      {
        title: 'Glosarium istilah PACS & radiologi',
        glossary: [
          { term: 'PACS', def: 'Picture Archiving and Communication System — sistem penyimpanan dan distribusi gambar medis digital.' },
          { term: 'DICOM', def: 'Digital Imaging and Communications in Medicine — standar format file gambar medis.' },
          { term: 'CTR', def: 'Cardiothoracic Ratio — rasio lebar jantung terhadap lebar thorax, marker penting kardiomegali.' },
          { term: 'Worklist', def: 'Daftar studi yang perlu dibaca, diurutkan berdasarkan prioritas.' },
          { term: 'Modality', def: 'Jenis alat imaging: CR (X-ray), CT, MRI, US (Ultrasound), dll.' },
          { term: 'TAT', def: 'Turnaround Time — waktu dari studi masuk hingga laporan selesai.' },
          { term: 'Smart Queue', def: 'Algoritma AIRIS untuk mengurutkan worklist berdasarkan urgency dan kritikalitas klinis.' },
          { term: 'AI Overlay', def: 'Visualisasi hasil segmentasi dan analisis AI yang ditampilkan di atas gambar DICOM.' },
        ]
      },
      {
        title: 'Design tokens ringkas',
        body: 'Referensi cepat untuk designer dan developer yang bekerja pada AIRIS.',
        swatches: [
          { color: '#FFFFFF', label: 'bg-base' },
          { color: '#F8F9FA', label: 'bg-surface' },
          { color: '#F1F3F5', label: 'bg-elevated' },
          { color: '#1B51D8', label: 'accent-blue' },
          { color: '#E86A1A', label: 'accent-orange' },
          { color: '#6B3FA0', label: 'accent-purple' },
          { color: '#46B740', label: 'accent-green' },
          { color: '#E6D728', label: 'accent-yellow' },
        ]
      }
    ]
  }
];
