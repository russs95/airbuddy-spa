// ── AirBuddy build guide content (EN / ID) ────────────────────────────────────
// Distilled from the turtleOS repo docs (hardware_stack.md, wiring_guide.md,
// Power_System.md, first_time_setup.md) and its airOS installer. Those docs
// describe the hope turtle, so only the parts airOS uses (turtle_mode: false)
// are covered here.
//
// Strings are rendered with v-html so they can hold inline links: keep them
// static, never put user or API data in them. The installer, the device and the
// dashboard are in English, so the Indonesian text quotes their labels as shown.
import { HARDWARE_DOC_URL, POWER_DOC_URL, REPO_URL, SIGNUP_URL, WIRING_DOC_URL } from '~/lib/projectLinks'

const ext = (url: string, text: string) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`

const swatch = { red: '#ef4444', black: '#111827', green: '#22c55e', yellow: '#eab308', purple: '#a855f7' }

const en = {
  title: 'Build your own AirBuddy',
  lead: 'You\'ll wire a few small modules to a thumbnail-sized microcontroller, install airOS with one command, and watch your readings arrive on your dashboard. You don\'t need any experience with microcontrollers.',
  turtle: {
    title: 'Why do the links say turtleOS?',
    text: 'AirBuddy shares its code and hardware with the hope turtle, a self-navigating boat. The firmware\'s air quality mode is called airOS. The turtle guides linked here also cover a servo, compass and solar charging, which your AirBuddy doesn\'t need.',
  },
  copy: 'Copy',
  copied: 'Copied',
  parts: {
    title: 'Gather your parts',
    coreTitle: 'What you need',
    core: [
      ['Seeed Studio XIAO ESP32-S3', 'The brain. Runs airOS and has WiFi built in.'],
      ['ENS160 + AHT21 sensor module', 'Reads TVOCs, estimated CO₂ (eCO₂), temperature and humidity.'],
      ['OLED display, 128×64 (SSD1306 or SH1106)', 'Shows your readings. Any size works if it is 128×64 pixels.'],
      ['DS3231 real-time clock', 'Keeps the time when the power is off.'],
      ['Momentary push button', 'Moves between screens. One with a built-in LED is a nice touch.'],
      ['Dupont jumper wires and a USB-C data cable', 'Some USB cables only charge, so check that yours carries data.'],
    ],
    extraTitle: 'Optional extras',
    extra: [
      ['SCD41 CO₂ sensor', 'Measures true CO₂. The ENS160 only estimates it.'],
      ['1S Li-ion battery (3.7 V) and on/off switch', 'Makes your AirBuddy portable.'],
      ['INA219 current monitor', 'Reports battery voltage and charge to your dashboard.'],
      ['Seeed L76K GNSS module for XIAO', 'Adds GPS location. It stacks straight onto the XIAO.'],
    ],
    note: `The ${ext(HARDWARE_DOC_URL, 'hardware stack')} has example shop listings for the XIAO, display, clock, button, INA219 and GPS module. The ENS160 + AHT21 and SCD41 aren't on that list, so search for them by name.`,
  },
  register: {
    title: 'Register your device',
    intro: 'Your AirBuddy needs an ID and a key before it can send readings to your account.',
    steps: [
      `${ext(SIGNUP_URL, 'Create a free Buwana account')}, or log in if you have one.`,
      'Open your <a href="/dashboard">dashboard</a> and choose <strong>Add Device</strong>.',
      'Name your AirBuddy, then pick or create its home and room.',
      'Save the <strong>device ID</strong> and <strong>device key</strong>. The installer asks for both in step 4.',
    ],
    warnTitle: 'The key is shown only once',
    warn: 'If you lose it, open the device on your dashboard and generate a new one.',
  },
  wire: {
    title: 'Wire it up',
    intro: `Unplug the board before you connect anything. The pin names below are printed on the XIAO. To find them, use the pinout picture in the ${ext(WIRING_DOC_URL, 'wiring guide')}.`,
    i2cTitle: 'Sensor, display and clock',
    i2cIntro: 'These modules all share the same four pins, so wire each one the same way. The optional SCD41 and INA219 connect here too.',
    i2cHead: ['Module pin', 'XIAO pin', 'Wire colour'],
    i2c: [
      ['VCC', '3V3', 'Red', swatch.red],
      ['GND', 'GND', 'Black', swatch.black],
      ['SDA', 'D4 (GPIO5)', 'Green', swatch.green],
      ['SCL', 'D5 (GPIO6)', 'Yellow', swatch.yellow],
    ],
    buttonTitle: 'Button',
    buttonHead: ['Button wire', 'XIAO pin', 'Wire colour'],
    button: [
      ['Button signal', 'D3 (GPIO4)', 'Purple', swatch.purple],
      ['Button ground', 'GND', 'Black', swatch.black],
      ['Button LED + (optional, through a resistor)', 'D1 (GPIO2)', 'Yellow', swatch.yellow],
      ['Button LED −', 'GND', 'Black', swatch.black],
    ],
    powerTitle: 'Power',
    powerUsb: '<strong>USB-C is all you need.</strong> If your AirBuddy will stay in one place, skip the battery.',
    powerBattery: 'To make it portable, use a single 3.7 V Li-ion cell and the pads on the underside of the XIAO:',
    battery: [
      'Battery + → on/off switch → <strong>BAT+</strong>',
      'Battery − → <strong>BAT−</strong>',
      'With an INA219: battery + → <strong>VIN+</strong>, then <strong>VIN−</strong> → switch → <strong>BAT+</strong>. Connect its GND to battery − as well.',
    ],
    powerNote: `The XIAO charges the battery over USB-C while the switch is on. The ${ext(POWER_DOC_URL, 'power system guide')} has a diagram. Follow its battery, INA219 and switch wiring, and ignore the servo and solar parts.`,
    warnTitle: 'Check the battery polarity twice',
    warn: 'Reversed or shorted Li-ion cells can destroy the board or catch fire. Use a cell with built-in protection, and never connect it to the 3V3 pin.',
    gpsTitle: 'GPS module',
    gps: 'The L76K stacks onto the XIAO, so it needs no wires. Solder any battery wires first, because you can\'t reach the pads afterwards. It also uses pins D0, D6, D7 and D10, so leave those free.',
  },
  install: {
    title: 'Install airOS',
    intro: 'You need a Mac or Linux computer with <code>git</code>, <code>python3</code>, <code>curl</code> and <code>rsync</code>. The installer fetches its other tools itself. Plug the XIAO in over USB-C, open a terminal and run:',
    bootTitle: 'Put a new board into bootloader mode',
    bootIntro: 'The installer tells you when to do this:',
    boot: [
      'Unplug the USB cable.',
      'Hold down the tiny <strong>BOOT</strong> button on the XIAO, marked <strong>B</strong>.',
      'Plug the cable back in while you hold it, then let go.',
    ],
    bootNote: 'After flashing, unplug the board and plug it in again when asked.',
    askTitle: 'What the installer asks',
    ask: [
      ['Have you flashed your board yet?', 'Answer n on a new board. The installer flashes MicroPython for you.'],
      ['WiFi name and password', 'The network your AirBuddy will use at home.'],
      ['Telemetry mode', 'Press Enter for auto, then Enter again to post a reading every 120 seconds.'],
      ['Device ID and device key', 'The two values you saved in step 2.'],
      ['Hours offset from UTC', 'For example 7 for Jakarta, or -5 for New York.'],
      ['Is a GPS module attached?', 'Answer n unless you stacked the L76K module.'],
      ['OLED column offset', 'Keep 0. If the picture sits slightly to one side (common on SH1106), use 2.'],
      ['Set the onboard RTC clock', 'Choose 1 to copy the time from your computer.'],
    ],
    askNote: 'It shows your settings to confirm before it clears the board and uploads airOS. The clock question comes last.',
  },
  firstBoot: {
    title: 'First boot',
    intro: 'The installer ends by connecting you to the board. Press <kbd>Ctrl</kbd>+<kbd>D</kbd> to restart it and watch it boot, and <kbd>Ctrl</kbd>+<kbd>]</kbd> to leave. The display shows a progress bar, then the "Know thy air" screen. Use the button to look around:',
    gestureHead: ['Button', 'What you see'],
    gestures: [
      ['Single click', 'Air readings: CO₂, TVOC, temperature and summary'],
      ['Double click', 'Time'],
      ['Triple click', 'Connection: online status, telemetry, WiFi and device'],
      ['Hold for 3 seconds', 'Battery, GPS, sleep and version'],
    ],
    helpTitle: 'If something isn\'t working',
    noBoard: ['The installer can\'t find the board', 'Try another USB cable, as yours may be charge-only.'],
    blank: ['The display is blank, or it says no sensors are connected', 'Check that SDA goes to D4 and SCL to D5. Then list the modules the board can see. You should find 0x3C (display), 0x53 (ENS160), 0x38 (AHT21) and 0x68 (clock):'],
    blankNote: 'If you installed <code>mpremote</code> yourself, use that instead of the long path.',
    mistyped: ['You mistyped a setting', 'Run the installer again. Answer y when it asks whether the board is already flashed.'],
    stuck: ['You\'re still stuck', `${ext(`${REPO_URL}/issues`, 'Open an issue on GitHub')}.`],
  },
  dashboard: {
    title: 'See your air',
    text: 'Put your AirBuddy where you spend your time, away from open windows and direct sun. Once it\'s on WiFi, readings reach your dashboard every couple of minutes. The dashboard also tells you when a new airOS version is out and how to update.',
    open: 'Open the dashboard',
    code: 'View the code',
  },
}

const id: typeof en = {
  title: 'Rakit AirBuddy Anda sendiri',
  lead: 'Anda akan menyambungkan beberapa modul kecil ke mikrokontroler seukuran ibu jari, memasang airOS dengan satu perintah, lalu melihat data udara Anda muncul di dasbor. Anda tidak perlu berpengalaman dengan mikrokontroler.',
  turtle: {
    title: 'Mengapa tautannya bertuliskan turtleOS?',
    text: 'AirBuddy berbagi kode dan perangkat keras dengan hope turtle, perahu yang bernavigasi sendiri. Mode kualitas udara pada firmware ini disebut airOS. Panduan turtle yang ditautkan di sini juga membahas servo, kompas, dan pengisian daya surya, yang tidak diperlukan AirBuddy Anda. Panduan tersebut berbahasa Inggris.',
  },
  copy: 'Salin',
  copied: 'Tersalin',
  parts: {
    title: 'Siapkan komponen',
    coreTitle: 'Yang Anda butuhkan',
    core: [
      ['Seeed Studio XIAO ESP32-S3', 'Otak perangkat. Menjalankan airOS dan sudah dilengkapi WiFi.'],
      ['Modul sensor ENS160 + AHT21', 'Membaca TVOC, perkiraan CO₂ (eCO₂), suhu, dan kelembapan.'],
      ['Layar OLED 128×64 (SSD1306 atau SH1106)', 'Menampilkan hasil pembacaan. Ukuran apa pun bisa dipakai asalkan resolusinya 128×64 piksel.'],
      ['Modul jam (RTC) DS3231', 'Menjaga waktu tetap tepat saat daya mati.'],
      ['Tombol tekan (momentary)', 'Untuk berpindah layar. Tombol dengan LED bawaan lebih menarik.'],
      ['Kabel jumper Dupont dan kabel data USB-C', 'Sebagian kabel USB hanya untuk mengisi daya, jadi pastikan kabel Anda bisa mengirim data.'],
    ],
    extraTitle: 'Tambahan opsional',
    extra: [
      ['Sensor CO₂ SCD41', 'Mengukur CO₂ sebenarnya. ENS160 hanya memperkirakannya.'],
      ['Baterai Li-ion 1S (3,7 V) dan sakelar on/off', 'Membuat AirBuddy Anda bisa dibawa ke mana-mana.'],
      ['Monitor arus INA219', 'Mengirim data tegangan dan pengisian baterai ke dasbor.'],
      ['Modul GNSS Seeed L76K untuk XIAO', 'Menambahkan lokasi GPS. Modul ini ditumpuk langsung di atas XIAO.'],
    ],
    note: `${ext(HARDWARE_DOC_URL, 'Daftar perangkat keras')} memuat contoh toko untuk XIAO, layar, jam, tombol, INA219, dan modul GPS. ENS160 + AHT21 dan SCD41 tidak ada di daftar itu, jadi carilah berdasarkan namanya.`,
  },
  register: {
    title: 'Daftarkan perangkat',
    intro: 'AirBuddy Anda memerlukan ID dan kunci sebelum dapat mengirim data ke akun Anda.',
    steps: [
      `${ext(SIGNUP_URL, 'Buat akun Buwana gratis')}, atau masuk jika sudah punya.`,
      'Buka <a href="/dashboard">dasbor</a> Anda dan pilih <strong>Add Device</strong>.',
      'Beri nama AirBuddy Anda, lalu pilih atau buat rumah (Home) dan ruangannya (Room).',
      'Simpan <strong>ID perangkat</strong> (device ID) dan <strong>kunci perangkat</strong> (device key). Penginstal akan meminta keduanya di langkah 4.',
    ],
    warnTitle: 'Kunci hanya ditampilkan sekali',
    warn: 'Jika hilang, buka perangkat tersebut di dasbor dan buat kunci baru.',
  },
  wire: {
    title: 'Sambungkan kabel',
    intro: `Cabut papan dari sumber daya sebelum menyambungkan apa pun. Nama pin di bawah ini tercetak pada XIAO. Untuk menemukannya, lihat gambar pinout di ${ext(WIRING_DOC_URL, 'panduan pengkabelan')}.`,
    i2cTitle: 'Sensor, layar, dan jam',
    i2cIntro: 'Semua modul ini memakai empat pin yang sama, jadi sambungkan masing-masing dengan cara yang sama. SCD41 dan INA219 opsional juga disambungkan di sini.',
    i2cHead: ['Pin modul', 'Pin XIAO', 'Warna kabel'],
    i2c: [
      ['VCC', '3V3', 'Merah', swatch.red],
      ['GND', 'GND', 'Hitam', swatch.black],
      ['SDA', 'D4 (GPIO5)', 'Hijau', swatch.green],
      ['SCL', 'D5 (GPIO6)', 'Kuning', swatch.yellow],
    ],
    buttonTitle: 'Tombol',
    buttonHead: ['Kabel tombol', 'Pin XIAO', 'Warna kabel'],
    button: [
      ['Sinyal tombol', 'D3 (GPIO4)', 'Ungu', swatch.purple],
      ['Ground tombol', 'GND', 'Hitam', swatch.black],
      ['LED tombol + (opsional, melalui resistor)', 'D1 (GPIO2)', 'Kuning', swatch.yellow],
      ['LED tombol −', 'GND', 'Hitam', swatch.black],
    ],
    powerTitle: 'Daya',
    powerUsb: '<strong>USB-C saja sudah cukup.</strong> Jika AirBuddy Anda akan tetap di satu tempat, Anda tidak perlu baterai.',
    powerBattery: 'Agar bisa dibawa-bawa, gunakan satu sel Li-ion 3,7 V dan pad di sisi bawah XIAO:',
    battery: [
      'Baterai + → sakelar on/off → <strong>BAT+</strong>',
      'Baterai − → <strong>BAT−</strong>',
      'Dengan INA219: baterai + → <strong>VIN+</strong>, lalu <strong>VIN−</strong> → sakelar → <strong>BAT+</strong>. Sambungkan juga GND-nya ke baterai −.',
    ],
    powerNote: `XIAO mengisi baterai melalui USB-C selama sakelar menyala. ${ext(POWER_DOC_URL, 'Panduan sistem daya')} memuat diagramnya. Ikuti pengkabelan baterai, INA219, dan sakelar, lalu abaikan bagian servo dan panel surya.`,
    warnTitle: 'Periksa polaritas baterai dua kali',
    warn: 'Sel Li-ion yang terbalik atau korslet dapat merusak papan atau terbakar. Gunakan sel dengan proteksi bawaan, dan jangan pernah menyambungkannya ke pin 3V3.',
    gpsTitle: 'Modul GPS',
    gps: 'L76K ditumpuk di atas XIAO, jadi tidak memerlukan kabel. Solder kabel baterai terlebih dahulu, karena pad tidak bisa dijangkau setelahnya. Modul ini juga memakai pin D0, D6, D7, dan D10, jadi biarkan pin tersebut kosong.',
  },
  install: {
    title: 'Pasang airOS',
    intro: 'Anda memerlukan komputer Mac atau Linux dengan <code>git</code>, <code>python3</code>, <code>curl</code>, dan <code>rsync</code>. Penginstal akan mengunduh alat lainnya sendiri. Sambungkan XIAO melalui USB-C, buka terminal, lalu jalankan:',
    bootTitle: 'Masukkan papan baru ke mode bootloader',
    bootIntro: 'Penginstal akan memberi tahu kapan Anda perlu melakukannya:',
    boot: [
      'Cabut kabel USB.',
      'Tekan dan tahan tombol kecil <strong>BOOT</strong> pada XIAO, yang bertanda <strong>B</strong>.',
      'Sambungkan kembali kabel sambil menahan tombol, lalu lepaskan.',
    ],
    bootNote: 'Setelah proses flash selesai, cabut papan dan sambungkan kembali saat diminta.',
    askTitle: 'Yang ditanyakan penginstal',
    ask: [
      ['Apakah papan sudah di-flash? (Have you flashed your board yet?)', 'Jawab n untuk papan baru. Penginstal akan memasang MicroPython untuk Anda.'],
      ['Nama dan kata sandi WiFi (WiFi network name, WiFi password)', 'Jaringan yang akan dipakai AirBuddy di rumah.'],
      ['Mode telemetri (Telemetry mode)', 'Tekan Enter untuk auto, lalu Enter lagi untuk mengirim data setiap 120 detik.'],
      ['ID dan kunci perangkat (Device ID, Device key)', 'Dua nilai yang Anda simpan di langkah 2.'],
      ['Selisih jam dari UTC (Hours offset from UTC)', 'Isi 7 untuk WIB, 8 untuk WITA, atau 9 untuk WIT.'],
      ['Apakah modul GPS terpasang? (Is a GPS module attached?)', 'Jawab n kecuali Anda memasang modul L76K.'],
      ['Geseran kolom OLED (OLED column offset)', 'Biarkan 0. Jika gambar sedikit bergeser ke samping (umum pada SH1106), gunakan 2.'],
      ['Atur jam RTC (Set the onboard RTC clock)', 'Pilih 1 untuk menyalin waktu dari komputer Anda.'],
    ],
    askNote: 'Penginstal menampilkan pengaturan Anda untuk dikonfirmasi sebelum mengosongkan papan dan mengunggah airOS. Pertanyaan tentang jam muncul paling akhir.',
  },
  firstBoot: {
    title: 'Nyalakan pertama kali',
    intro: 'Di akhir proses, penginstal menghubungkan Anda ke papan. Tekan <kbd>Ctrl</kbd>+<kbd>D</kbd> untuk memulai ulang dan melihat proses boot, dan <kbd>Ctrl</kbd>+<kbd>]</kbd> untuk keluar. Layar menampilkan bilah kemajuan, lalu layar "Know thy air". Gunakan tombol untuk menjelajah:',
    gestureHead: ['Tombol', 'Yang ditampilkan'],
    gestures: [
      ['Klik sekali', 'Data udara: CO₂, TVOC, suhu, dan ringkasan'],
      ['Klik dua kali', 'Waktu'],
      ['Klik tiga kali', 'Koneksi: status online, telemetri, WiFi, dan perangkat'],
      ['Tahan selama 3 detik', 'Baterai, GPS, mode tidur, dan versi'],
    ],
    helpTitle: 'Jika ada yang tidak berfungsi',
    noBoard: ['Penginstal tidak menemukan papan', 'Coba kabel USB lain, karena kabel Anda mungkin hanya untuk mengisi daya.'],
    blank: ['Layar kosong, atau muncul pesan bahwa tidak ada sensor yang tersambung', 'Pastikan SDA tersambung ke D4 dan SCL ke D5. Lalu tampilkan daftar modul yang terdeteksi papan. Anda seharusnya menemukan 0x3C (layar), 0x53 (ENS160), 0x38 (AHT21), dan 0x68 (jam):'],
    blankNote: 'Jika Anda memasang <code>mpremote</code> sendiri, gunakan perintah itu sebagai ganti path yang panjang.',
    mistyped: ['Anda salah mengetik pengaturan', 'Jalankan penginstal lagi. Jawab y saat ditanya apakah papan sudah di-flash.'],
    stuck: ['Masih mengalami kendala', `${ext(`${REPO_URL}/issues`, 'Buat issue di GitHub')}.`],
  },
  dashboard: {
    title: 'Lihat udara Anda',
    text: 'Letakkan AirBuddy di tempat Anda biasa beraktivitas, jauh dari jendela terbuka dan sinar matahari langsung. Setelah terhubung ke WiFi, data akan masuk ke dasbor setiap beberapa menit. Dasbor juga memberi tahu saat versi airOS baru tersedia dan cara memperbaruinya.',
    open: 'Buka dasbor',
    code: 'Lihat kodenya',
  },
}

export const buildGuide = { en, id }
