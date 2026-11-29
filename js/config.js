// ============================================================
// CONFIG.JS — Pusat konfigurasi. Ubah data di file ini saja.
// ============================================================

export const CONFIG = {
  // --- Identitas pasangan ---
  partnerName: "Rai & Ria",     // GANTI: nama pasangan
  nickname: "Sayang",                  // GANTI: nama panggilan

  // --- Tanggal penting (format: "YYYY-MM-DD") ---
  anniversaryStartDate: "2026-03-11", // GANTI: tanggal jadian
  day300Date: "2026-11-30",           // GANTI: tanggal anniversary ke-300

  // --- Login ---
  // Login bisa pakai tanggal jadian (format di atas) ATAU passcode di bawah.
  // CATATAN KEAMANAN: ini cuma kunci tampilan di browser, bukan autentikasi
  // aman — siapapun yang buka source code bisa lihat passcode ini.
  passcode: "300DAYS", // GANTI: passcode login

  // --- Musik (BGM) ---
  music: {
    url: "assets/audio/love..mp3", // GANTI: isi dengan URL file audio (mp3/ogg). Kosongkan jika belum ada.
    title: "Love", // GANTI: judul lagu
  },

  // --- Surat 300 Hari (Popup setelah login) ---
  loveLetter: {
    heading: "Happy 300 Days, Ria! ♡",
    paragraphs: [
      { text: "hiii, riaaa." },
      { text: "nggak kerasa ya, udah 300 hari aja. 300 hari mungkin kedengarannya biasa aja buat orang lain, tapi buat aku, ada banyak hal kecil yang ternyata jadi bagian menyenangkan dari hari-hari ini." },
      { text: "mulai dari obrolan random yang kadang nggak jelas arahnya, saling ledek, ketawa gara-gara hal sepele, sampai sesi main yang kadang menangnya bikin senang dan kalahnya malah bikin pengen uninstall game wkwkwk." },
      { text: "jujur, aku suka hal-hal sederhana kayak gitu. nggak harus selalu ada sesuatu yang spesial buat bikin hari terasa menyenangkan. kadang cukup ada kamu, ngobrol sebentar, cerita hal random, atau sekadar saling nanya lagi ngapain aja udah lebih dari cukup." },
      { text: "makasih ya, udah jadi bagian dari 300 hari ini. makasih buat semua cerita, waktu, perhatian, dan hal-hal kecil yang mungkin kamu sendiri nggak sadar kalau itu berarti buat aku." },
      { text: "aku juga nggak mau sok bilang kalau semuanya bakal selalu berjalan mulus. pasti ada hari ketika kita sibuk, capek, nggak punya banyak waktu, atau bahkan nggak tahu mau ngobrolin apa. tapi aku harap, sesibuk apa pun nanti, kita tetap bisa saling menyempatkan waktu." },
      { text: "dan satu lagi, jangan terlalu sering capek sendiri ya, ria. kalau ada yang bikin kamu pusing, jangan semuanya dipendem. kamu nggak harus selalu bisa menghadapi semuanya sendirian." },
      { text: "aku mungkin nggak selalu punya kata-kata yang bagus buat disampaikan, kadang malah lebih sering ngomong ngawur atau ngejokes nggak jelas. tapi di balik itu, aku beneran senang bisa kenal dan punya kamu di hari-hariku." },
      { text: "semoga setelah 300 hari ini masih ada banyak cerita lain yang bisa kita kumpulin. lebih banyak ketawa, lebih banyak momen random, lebih banyak kemenangan, dan tentunya lebih banyak hari yang bisa kita lewati bareng." },
      { text: "happy 300 days, ria.", strong: true },
      { text: "thank you for being here, for being you, and for making these little moments worth remembering." },
      { text: "let's make more memories together, okay?" },
    ],
    closing: "with lots of love,",
    signature: "your favorite person ♡",
  },

  // --- Kapsul waktu ---
  timeCapsule: {
    openDate: "2027-03-11", // GANTI: tanggal kapsul boleh dibuka
    letterTitle: "A Letter From Our Past",
    greeting: "Halo, sayangku di masa depan,",
    paragraphs: [
      "Kalau kamu baca ini, berarti kita sudah melewati lebih banyak hari lagi bersama. Aku nulis ini waktu masih sibuk-sibuknya menghitung hari ke-300 kita, masih norak senyum sendiri tiap buka chat kamu.",
      "Aku cuma mau kamu ingat, apapun yang terjadi di antara sekarang dan nanti, momen ini — kita berdua, usaha kita, tawa kita — itu nyata dan berharga banget buat aku.",
      "Semoga pas kamu baca ini, kita makin kuat, makin lucu berantemnya, dan makin sayang-sayangnya kayak pas aku nulis surat ini.",
    ],
    closing: "Selalu cinta kamu, hari ini dan nanti.",
    signature: "— Yang nulis surat ini sambil senyum sendiri",
  },

  // --- Kenangan (Timeline) ---
  // image: "" -> otomatis pakai placeholder scrapbook yang estetis
  memories: [
    {
      id: "m1",
      title: "First Meet",
      date: "2026-04-11",
      image: "assets/images/memories/m1.jpg",
      story: "Pertama kali ketemu, deg-degan banget sampai lupa mau ngomong apa. Tapi ternyata obrolan kita ngalir aja.",
    },
    {
      id: "m2",
      title: "Our First Photo",
      date: "2026-04-11",
      image: "assets/images/memories/m2.jpg",
      story: "Foto pertama berdua, masih malu-malu depan kamera tapi senyumnya udah nggak bisa ditahan.",
    },
    {
      id: "m3",
      title: "Little Adventure",
      date: "2026-06-13",
      image: "assets/images/memories/m3.jpg",
      story: "Jalan-jalan kecil yang jadi salah satu hari paling seru. Nyasar sedikit, ketawa banyak.",
    },
    {
      id: "m4",
      title: "200 Days of Us",
      date: "2026-08-22",
      image: "assets/images/memories/m4.jpg",
      story: "Hari ke-200 jadi momen di mana kita berhenti sebentar buat sadar seberapa jauh kita sudah melangkah. Nggak ada perayaan mewah—cukup duduk berdua, ngobrol soal hal-hal kecil yang dulu cuma jadi wacana, lalu ketawa bareng mengingat betapa canggungnya kita di awal. Di hari itu semuanya terasa lebih tenang dan yakin, seolah semesta pelan-pelan bilang kalau pulang yang paling nyaman adalah ke kamu.",
    },
    {
      id: "m5",
      title: "300 Days Together",
      date: "2026-11-30",
      image: "assets/images/memories/m5.jpg",
      story: "300 hari sudah kita lewati. Ini baru permulaan dari banyak hari lainnya.",
    },
  ],

  // --- Puzzle ---
  puzzle: {
    // Gambar yang disusun. Kosongkan -> pakai placeholder bawaan.
    image: "assets/images/memories/puzzle.jpg",
    gridSize: 3, // grid 3x3
    winMessage: "Akhirnya utuh lagi. Makasih sudah nyusun kenangan kita pelan-pelan.",
  },

  // --- Kupon (Daily Gacha) ---
  coupons: [
    { id: "c5", title: "Berburu Mie Ayam Baru", desc: "Cari warung mie ayam baru yang belum pernah kita coba, lalu kasih rating jujur berdua." },
    { id: "c6", title: "Jajan Sore Sepulang Sekolah", desc: "Beli jajanan favorit (cireng, tulgapit, atau es teh) buat dimakan bareng sambil santai." },
    { id: "c7", title: "Pulang Bareng 1 motor", desc: "Pulang sekolah bareng tanpa buru-buru, ngobrol ngalor-ngidul sepanjang jalan." },
    { id: "c8", title: "Belajar & Ngerjain PR Bareng", desc: "Ngerjain tugas atau belajar bareng biar nggak kerasa berat, bonus sesi curhat." },
    { id: "c9", title: "Sharing Earphone & Playlist", desc: "Dengerin playlist favorit masing-masing sambil sharing satu pasang earphone." },
    { id: "c10", title: "Voice Note Pengantar Tidur", desc: "Kirim voice note cerita random atau ucapan manis sebelum tidur malam." },
    { id: "c11", title: "Foto Self-Timer Berdua", desc: "Ambil foto random berdua pakai timer HP di tempat favorit atau sepulang sekolah." },
    { id: "c12", title: "Pelukan Hangat 1 Menit", desc: "Pelukan gratis kapan aja lagi capek habis ulangan, ekskul, atau lagi kangen." },
    { id: "c13", title: "Surat di Kertas Binder", desc: "Surat tulisan tangan di kertas binder atau memo kecil, diselipin diam-diam ke tas." },
    { id: "c14", title: "Call Malam Sampai Ngantuk", desc: "Teleponan malam tanpa topik berat, cukup nemenin sampai salah satu ketiduran." },
    { id: "c15", title: "Bebas Pilih Film / Anime", desc: "Nonton bareng (ketemu langsung atau nobar online) dan kamu bebas pilih tontonannya." },
    { id: "c16", title: "Mabar Game 1 Jam Penuh", desc: "Main game bareng selama satu jam tanpa boleh ngambek kalau kalah." },
    { id: "c17", title: "Deep Talk Tanpa HP", desc: "Ngobrol dari hati ke hati selama 30–60 menit, semua HP ditaruh jauh-jauh dulu." },
    { id: "c18", title: "5 Pujian Khusus Hari Ini", desc: "Dengerin 5 hal yang paling disukai dari kamu hari ini, langsung tanpa ditahan." },
    { id: "c19", title: "Bantu Beresin Tugas Sekolah", desc: "Dibantuin nyatet, ngecek tugas, atau nyari bahan presentasi pas lagi mepet deadline." },
    { id: "c20", title: "Jalan Sore Lihat Senja", desc: "Jalan santai atau duduk bareng sore-sore sambil lihat langit senja dan cerita soal hari ini." },
    { id: "c21", title: "Kartu Anti-Ngambek", desc: "Kartu damai sekali pakai kalau lagi salah paham kecil—langsung baikan tanpa gengsi." },
    { id: "c22", title: "Pijat Bahu 10 Menit", desc: "Pijat bahu atau tangan gratis habis capek sekolah, ulangan, atau kegiatan ekskul." },
    { id: "c23", title: "DJ Penuh di Perjalanan", desc: "Kamu jadi pengatur lagu sepenuhnya dan bebas muter lagu apa aja selama kita di jalan." },
    { id: "c24", title: "Cetak 1 Foto Kenangan", desc: "Pilih satu foto favorit kita buat dicetak atau disimpan jadi kenangan fisik di dompet." },
    { id: "c25", title: "Santai Bareng di Perpus / Taman", desc: "Habisin waktu tenang berdua di taman atau perpustakaan sambil baca atau gambar bareng." },
    { id: "c26", title: "Pinjam Hoodie / Jaket Seharian", desc: "Bebas pinjam hoodie atau jaket favorit pasangan buat dipakai seharian penuh." },
    { id: "c27", title: "Morning Boost Super Panjang", desc: "Pesan semangat panjang pas pagi hari sebelum berangkat sekolah" },
    { id: "c28", title: "Es Krim Berdua Pas Panas", desc: "Beli es krim atau minuman dingin buat dinikmati bareng pas cuaca lagi terik." },
    { id: "c29", title: "Ngobrolin Mimpi Setelah Lulus", desc: "Sesi ngobrol santai bahas kenangan masa kecil dan rencana impian setelah lulus SMA nanti." },
    { id: "c30", title: "Kejutan Kecil Penuh Niat", desc: "Satu kejutan manis yang nggak harus mahal—bisa jajan favorit, origami, atau catatan lucu." },
  ],
};
