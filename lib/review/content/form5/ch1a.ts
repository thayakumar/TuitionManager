import type { Checkpoint } from "@/lib/review/types";

export const misconceptions: Record<string, string> = {
  "mc-f5-1a-cybercrime-perspective":
    "Mengelirukan jenayah siber perspektif pengguna persendirian dan institusi (seperti phishing, pembulian siber, cetak rompak) dengan perspektif keselamatan negara (seperti serangan infrastruktur kritikal dan hacktivism).",
  "mc-f5-1a-ipv4-vs-ipv6":
    "Menganggap IPv4 menggantikan IPv6 untuk menyokong perkembangan Internet of Things (IoT), sedangkan IPv6 yang menggantikan IPv4 bagi menampung pertambahan bilangan alamat IP peranti.",
  "mc-f5-1a-phishing-vs-malware":
    "Menyamakan kecurian maklumat melalui penyamaran e-mel organisasi terkenal (phishing) dengan jangkitan perisian berbahaya (malware/virus) atau serangan pelumpuhan perkhidmatan (DDoS).",
  "mc-f5-1a-ethics-permission":
    "Menganggap penggunaan sumber komputer, fail peribadi atau perisian hak cipta orang lain tanpa kebenaran adalah beretika sekiranya tidak merosakkan perkakasan atau tiada keuntungan kewangan.",
  "mc-f5-1a-double-verification":
    "Menyangka dua pengesahan (double verification) bermaksud menaip kata laluan yang sama sebanyak dua kali, bukannya gabungan kata laluan dengan lapisan kedua seperti nombor kunci keselamatan atau biometrik.",
  "mc-f5-1a-weak-password":
    "Membina kata laluan berasaskan maklumat peribadi (nama, tarikh lahir, nombor kad pengenalan) atau kurang daripada 8 aksara tanpa gabungan huruf, nombor dan simbol.",
  "mc-f5-1a-symmetric-vs-asymmetric":
    "Menukar maksud penyulitan simetri (menggunakan kunci yang sama) dengan penyulitan tidak simetri (menggunakan pasangan kunci yang berlainan untuk penyulitan dan nyahsulit).",
  "mc-f5-1a-plaintext-vs-ciphertext":
    "Menukar istilah teks biasa (plaintext — data asal sebelum disulitkan) dengan teks sifer (ciphertext — bentuk kod rahsia selepas disulitkan).",
  "mc-f5-1a-caesar-direction":
    "Menolak nilai anjakan n semasa proses penyulitan (encryption) atau menambah nilai anjakan n semasa proses nyahsulit (decryption) dalam Caesar Cipher.",
  "mc-f5-1a-caesar-off-by-one":
    "Tersilap mengira bilangan anjakan sebanyak satu kedudukan kerana mengira huruf asal sebagai anjakan pertama dalam formula E_n(x) = (x + n) mod 26.",
  "mc-f5-1a-caesar-wrap":
    "Gagal memusingkan semula abjad menggunakan operasi mod 26 apabila anjakan melepasi huruf Z (kembali ke A) atau berundur melepasi huruf A (kembali ke Z).",
  "mc-f5-1a-piracy-vs-hacking":
    "Mengelirukan perbuatan cetak rompak (menyalin atau mengedar karya hak cipta tanpa kebenaran) dengan penggodaman (memintas komunikasi rangkaian bagi memperoleh data pengguna).",
  "mc-f5-1a-malaysia-cyberlaw":
    "Tersilap mengenal pasti akta siber Malaysia (seperti mengelirukan Akta Jenayah Komputer 1997, Akta Hak Cipta pindaan 1997, Akta Perlindungan Data Peribadi 2010 atau Perkara ke-7 Bill of Guarantees MSC Malaysia).",
  "mc-f5-1a-country-cyberlaw":
    "Mengelirukan dasar undang-undang siber antara negara (Amerika Syarikat, China dengan The Great Firewall of China, Arab Saudi dan Malaysia) dari aspek sekatan media sosial, kelucahan, perjudian dan kebebasan bersuara.",
  "mc-f5-1a-computing-careers":
    "Tersilap memadankan kerjaya atau kemahiran teknologi dengan empat bidang utama pengkomputeran (Sistem rangkaian & keselamatan rangkaian, Sokongan maklumat & perkhidmatan, Pengaturcaraan & pembangunan perisian, Web & komunikasi digital).",
  "mc-f5-1a-fde-order":
    "Menyusun fasa kitaran mesin (Capai–Nyahkod–Laksana / Fetch–Decode–Execute) dalam turutan yang salah, seperti menyahkod atau melaksanakan arahan sebelum mencapainya dari ingatan utama.",
  "mc-f5-1a-cu-vs-alu":
    "Menukar peranan Unit Kawalan (menjana isyarat kawalan dan menyahkod arahan) dengan Unit Aritmetik dan Logik / ALU (melaksanakan operasi aritmetik dan operasi logik).",
  "mc-f5-1a-register-roles":
    "Mengelirukan fungsi daftar khusus dalam CPU (PC memegang alamat arahan seterusnya, MAR memegang alamat lokasi ingatan, MDR memegang data/arahan keluar masuk ingatan, IR memegang arahan terkini untuk dinyahkod, ACC menyimpan input/output ALU).",
  "mc-f5-1a-system-bus":
    "Mengelirukan fungsi bas data (memindahkan data), bas alamat (membawa alamat lokasi ingatan atau peranti input/output) dan bas kawalan (membawa isyarat kawalan operasi sistem).",
  "mc-f5-1a-clock-speed":
    "Tersilap menukar unit kelajuan sistem jam (1 MHz = 1,000,000 kitaran sesaat; 1 GHz = 1,000 MHz = 1,000,000,000 kitaran sesaat) atau menyangka nilai hertz yang rendah menghasilkan pemprosesan lebih laju.",
  "mc-f5-1a-linear-vs-pipelining":
    "Mengelirukan pemprosesan linear/bersiri (satu arahan diselesaikan penuh IF-ID-EX sebelum arahan seterusnya bermula) dengan pemprosesan semasa yang menggunakan teknik talian paip (pipelining) secara bertindih.",
  "mc-f5-1a-cache-memory":
    "Menganggap ingatan para (cache) Tahap 1 lebih besar daripada Tahap 2 dan Tahap 3, atau mengelirukan sifat meruap RAM dengan sifat kekal ROM.",
  "mc-f5-1a-translator-types":
    "Mengelirukan fungsi Assembler (bahasa himpunan), Pengkompil / Compiler (menukar seluruh kod sumber sekaligus) dan Pentafsir / Interpreter (menukar kod sumber baris demi baris), atau terlupa bahawa Java dikompil ke bytecode dan kemudian ditafsir oleh JVM.",
  "mc-f5-1a-assembly-mnemonics":
    "Tersilap memahami simbol arahan bahasa himpunan (LOAD, STORE, ADD, SUB, MUL/MPY, DIV) atau aliran pelaksanaan atur cara antara input, penterjemah, ingatan utama (RAM), daftar, CPU dan output.",
  "mc-f5-1a-phishing-response":
    "Bertindak balas terhadap e-mel phishing dengan cara yang membahayakan, seperti membalas dengan kata laluan sebenar atau memajukannya kepada orang lain, kerana tidak menyedari e-mel itu cubaan penipuan.",
};

export const checkpoints: Checkpoint[] = [
  // =========================================================================
  // 1. f5-1.1.1 — Kesan Inovasi dalam Pengkomputeran
  // =========================================================================
  {
    id: "f5-1.1.1",
    code: "1.1.1",
    title: "Kesan Inovasi dalam Pengkomputeran",
    titleMs: "Kesan Inovasi dalam Pengkomputeran",
    game: "group-sort",
    objective:
      "Menganalisis kesan positif inovasi dalam teknologi rangkaian, storan, sistem pengoperasian dan sistem dalam talian serta mengelaskan kesan negatif jenayah siber mengikut perspektif.",
    draw: 8,
    items: [
      {
        id: "f5-1.1.1-q18",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap bidang inovasi dengan contohnya.",
        pairs: [
          { id: "p1", left: "Teknologi rangkaian", right: "Komputer yang berasingan disambungkan menjadi LAN, WAN dan Internet" },
          { id: "p2", left: "Teknologi storan", right: "Cakera keras 5 MB berkembang sehingga wujudnya storan awan" },
          { id: "p3", left: "Sistem pengoperasian", right: "Android dan iOS pada peranti mudah alih" },
        ],
        explanation: "Inovasi rangkaian menghubungkan komputer, inovasi storan menyimpan data dengan lebih baik, dan sistem pengoperasian mengawal operasi komputer.",
      },
      {
        id: "f5-1.1.1-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kelaskan contoh ancaman siber berikut mengikut dua perspektif jenayah siber yang digariskan dalam buku teks.",
        buckets: [
          { id: "pengguna", label: "Perspektif Pengguna Persendirian & Institusi" },
          { id: "negara", label: "Perspektif Keselamatan Negara" },
        ],
        cards: [
          {
            id: "c1",
            text: "Kecurian maklumat perbankan melalui e-mel palsu (phishing)",
            bucket: "pengguna",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "c2",
            text: "Serangan pengganas siber terhadap sistem kawalan trafik udara",
            bucket: "negara",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "c3",
            text: "Pembulian siber, skim cepat kaya dan perjudian dalam talian",
            bucket: "pengguna",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "c4",
            text: "Sabotaj siber terhadap sistem penjana elektrik dan sistem ketenteraan",
            bucket: "negara",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "c5",
            text: "Menyalin perisian berhak cipta secara tidak sah (cetak rompak)",
            bucket: "pengguna",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "c6",
            text: "Gerakan hacktivism (gabungan hacking dan aktivisme) ke atas sistem kerajaan",
            bucket: "negara",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
        ],
        explanation: "Tanya siapa yang menjadi sasaran. Jika mangsanya individu atau institusi, ancaman itu berada dalam perspektif pengguna. Jika sasarannya sistem kerajaan atau kemudahan penting negara, ia menjejaskan keselamatan negara.",
      },
      {
        id: "f5-1.1.1-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Tentukan sama ada situasi berikut merupakan kesan positif inovasi (sistem dalam talian) atau kesan negatif inovasi (jenayah siber).",
        buckets: [
          { id: "positif", label: "Kesan Positif (Sistem dalam Talian)" },
          { id: "negatif", label: "Kesan Negatif (Jenayah Siber)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Urusan pembayaran bil dan pemindahan wang melalui sistem e-perbankan",
            bucket: "positif",
          },
          {
            id: "c2",
            text: "Pembelajaran maya abad ke-21 menerusi portal e-pembelajaran",
            bucket: "positif",
          },
          {
            id: "c3",
            text: "Pemasangan malware secara senyap melalui sambungan Wi-Fi awam",
            bucket: "negatif",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c4",
            text: "Serangan Distributed Denial-of-Service (DDoS) untuk melumpuhkan pelayan",
            bucket: "negatif",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c5",
            text: "Jual beli barangan merentas sempadan menerusi sistem e-dagang",
            bucket: "positif",
          },
          {
            id: "c6",
            text: "Penghantaran lampiran e-mel bervirus yang menghapuskan data komputer penerima",
            bucket: "negatif",
          },
        ],
        explanation: "Sistem dalam talian memudahkan urusan harian seperti membayar, belajar dan berjual beli. Jenayah siber menggunakan teknologi yang sama untuk mencuri, merosakkan atau melumpuhkan sistem orang lain.",
      },
      {
        id: "f5-1.1.1-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Asingkan ciri serangan berikut kepada ancaman Phishing atau Malware (perisian berbahaya).",
        buckets: [
          { id: "phishing", label: "Serangan Phishing" },
          { id: "malware", label: "Serangan Malware / Virus" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menyamar sebagai organisasi terkenal seperti bank melalui e-mel",
            bucket: "phishing",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c2",
            text: "Memperdaya pengguna menyerahkan sendiri nombor kad kredit dan kata laluan",
            bucket: "phishing",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c3",
            text: "Program khas yang menjangkiti sistem komputer tanpa diketahui pemiliknya",
            bucket: "malware",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c4",
            text: "Mengurangkan ruang ingatan serta menghapuskan fail selepas lampiran dibuka",
            bucket: "malware",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "c5",
            text: "Menghantar salinan dirinya secara automatik ke senarai e-mel mangsa",
            bucket: "malware",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
        ],
        explanation: "Phishing menipu manusia: mangsa sendiri menyerahkan maklumatnya. Malware pula ialah program yang menyerang komputer dan bertindak sendiri selepas masuk ke dalam sistem.",
      },
      {
        id: "f5-1.1.1-q05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Bandingkan ciri storan fizikal awal dengan inovasi storan awan (cloud storage) masa kini.",
        buckets: [
          { id: "fizikal", label: "Storan Fizikal Tradisional" },
          { id: "awan", label: "Storan Awan (Cloud Storage)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Cakera keras pertama IBM tahun 1956 yang hanya berkapasiti 5 MB",
            bucket: "fizikal",
          },
          {
            id: "c2",
            text: "Cakera liut (floppy disk) yang perlu dibawa secara fizikal",
            bucket: "fizikal",
          },
          {
            id: "c3",
            text: "Data disimpan di pelayan Internet dan boleh dicapai di mana-mana sahaja",
            bucket: "awan",
          },
          {
            id: "c4",
            text: "Fail yang sama boleh diakses pada bila-bila masa melalui pelbagai peranti berliputan Internet",
            bucket: "awan",
          },
        ],
        explanation: "Storan fizikal mesti berada bersama-sama pengguna dan kapasitinya terhad. Storan awan menyimpan data di pelayan Internet, jadi data boleh dicapai dari mana-mana peranti yang bersambung ke Internet.",
      },
      {
        id: "f5-1.1.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah perubahan protokol alamat rangkaian yang diperlukan bagi menyokong pertambahan bilangan peranti elektronik dalam perkembangan Internet of Things (IoT)?",
        options: [
          {
            id: "a",
            text: "IPv4 menggantikan IPv6",
            misconception: "mc-f5-1a-ipv4-vs-ipv6",
          },
          { id: "b", text: "IPv6 menggantikan IPv4" },
          { id: "c", text: "LAN menggantikan WAN" },
          { id: "d", text: "Komputer stand alone menggantikan rangkaian pelayan" },
        ],
        answer: "b",
        explanation:
          "Perkembangan IoT memerlukan pertambahan bilangan nombor IP yang jauh lebih besar bagi peranti elektronik, maka IPv6 diperkenalkan bagi menggantikan IPv4.",
      },
      {
        id: "f5-1.1.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kes jenayah siber sukar dibuktikan dari segi identiti pelaku, cara, tujuan dan lokasi kejadian?",
        options: [
          {
            id: "a",
            text: "Kerana semua jenayah siber hanya melibatkan kecurian perkakasan komputer secara fizikal",
          },
          {
            id: "b",
            text: "Kerana jenayah siber boleh dilakukan dari jarak jauh melalui Internet tanpa kehadiran fizikal penjenayah",
          },
          {
            id: "c",
            text: "Kerana tiada sebarang undang-undang siber pernah digubal di mana-mana negara",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          {
            id: "d",
            text: "Kerana perisian sistem pengoperasian moden tidak merekodkan sebarang aktiviti rangkaian",
          },
        ],
        answer: "b",
        explanation:
          "Dunia tanpa sempadan membolehkan penjenayah siber menyerang dari jarak jauh menerusi Internet tanpa perlu berada secara fizikal di tempat kejadian.",
      },
      {
        id: "f5-1.1.1-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang penggodam mengubah sistem kawalan lampu isyarat utama bandar raya sehingga menyebabkan kesesakan teruk dan kemalangan jalan raya. Mengikut pengelasan buku teks, kes ini termasuk dalam kategori apa?",
        options: [
          {
            id: "a",
            text: "Jenayah siber dari perspektif keselamatan negara",
          },
          {
            id: "b",
            text: "Aktiviti cetak rompak perisian komersial",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "c",
            text: "Serangan phishing melalui penyamaran e-mel bagi mencuri maklumat peribadi",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "d",
            text: "Bukan jenayah siber kerana tidak melibatkan kecurian wang perbankan",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
        ],
        answer: "a",
        explanation:
          "Serangan ke atas infrastruktur kritikal dan sistem kawalan trafik/industri menjejaskan keselamatan awam serta ketenteraman negara, maka dikategorikan di bawah perspektif keselamatan negara.",
      },
      {
        id: "f5-1.1.1-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah maksud istilah malware dalam bidang keselamatan pengkomputeran?",
        options: [
          {
            id: "a",
            text: "E-mel penyamaran daripada institusi perbankan bagi memperdaya pengguna supaya mendedahkan nombor akaun dan kata laluan",
            misconception: "mc-f5-1a-phishing-vs-malware",
          },
          {
            id: "b",
            text: "Perkakasan pelayan storan awan yang rosak sehingga data pengguna tidak dapat dicapai",
          },
          {
            id: "c",
            text: "Perisian berbahaya (malicious software) yang menjangkiti sistem komputer tanpa disedari pemiliknya",
          },
          {
            id: "d",
            text: "Gabungan aktiviti penggodaman dan aktivisme politik",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
        ],
        answer: "c",
        explanation:
          "Malware berasal daripada perkataan malicious software (perisian berbahaya) yang menjangkiti sistem komputer tanpa disedari pemilik untuk merosakkan atau mencuri data.",
      },
      {
        id: "f5-1.1.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Gabungan inovasi dalam tiga bidang teknologi utama telah merangsang kewujudan sistem dalam talian seperti e-perbankan, e-dagang dan e-pembelajaran. Apakah tiga bidang tersebut?",
        options: [
          {
            id: "a",
            text: "Teknologi rangkaian, teknologi storan dan sistem pengoperasian",
          },
          {
            id: "b",
            text: "Kriptografi, cetak rompak dan forensik digital",
          },
          {
            id: "c",
            text: "Bahasa mesin, bahasa himpunan dan get logik",
          },
          {
            id: "d",
            text: "Peranti input, peranti output dan bekalan kuasa",
          },
        ],
        answer: "a",
        explanation:
          "Rajah 1.1.2 menegaskan bahawa inovasi dalam teknologi rangkaian, teknologi storan dan sistem pengoperasian menyumbang secara langsung kepada kewujudan sistem dalam talian.",
      },
      {
        id: "f5-1.1.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **jenayah siber**?",
        options: [
          { id: "a", text: "Kegagalan cakera keras yang menyebabkan data dalam sistem komputer hilang tanpa sengaja" },
          { id: "b", text: "Penyalahgunaan teknologi pengkomputeran dan Internet untuk melakukan aktiviti jenayah" },
          { id: "c", text: "Penggunaan Internet untuk mencari, berkongsi dan menyebarkan maklumat dengan cepat dan mudah" },
          { id: "d", text: "Penciptaan sistem pengoperasian baharu untuk mengawal rangkaian komputer pelayan" },
        ],
        answer: "b",
        explanation: "Kata kuncinya ialah penyalahgunaan. Teknologi yang sama boleh memberi manfaat, tetapi menjadi alat jenayah apabila digunakan untuk merosakkan, mencuri atau mengubah data.",
      },
      {
        id: "f5-1.1.1-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Internet mewujudkan dunia tanpa sempadan (borderless world). Apakah kesan **negatif** keadaan ini?",
        options: [
          { id: "a", text: "Murid dapat belajar di bilik darjah abad ke-21 dengan bantuan teknologi" },
          { id: "b", text: "Komputer kembali beroperasi secara sendirian tanpa sebarang rangkaian" },
          { id: "c", text: "Peniaga dapat menjalankan urusan jual beli dengan pelanggan di negara lain" },
          { id: "d", text: "Penjenayah dapat mengeksploitasi pelbagai aktiviti dalam ruang siber" },
        ],
        answer: "d",
        explanation: "Apabila sempadan tidak lagi menghalang perhubungan, peluang yang terbuka kepada semua orang turut terbuka kepada penjenayah. Pembelajaran dan perniagaan pula ialah kesan positif.",
      },
      {
        id: "f5-1.1.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Komputer Devi mempunyai pemproses, ingatan dan cakera keras yang baik, tetapi tidak dapat beroperasi kerana tiada perisian yang mengawal operasi keseluruhan sistemnya. Apakah yang perlu dipasang?",
        options: [
          { id: "a", text: "Sistem e-pembelajaran" },
          { id: "b", text: "Storan awan" },
          { id: "c", text: "Sistem pengoperasian" },
          { id: "d", text: "Media sosial" },
        ],
        answer: "c",
        explanation: "Komputer beroperasi dengan adanya sistem pengoperasian, iaitu perisian yang mengawal operasi keseluruhan sistem komputer. E-pembelajaran, storan awan dan media sosial hanya digunakan selepas komputer dapat beroperasi.",
      },
      {
        id: "f5-1.1.1-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Sekumpulan aktivis menggodam portal kerajaan lalu memaparkan mesej bantahan mereka di situ. Apakah istilah bagi perbuatan ini?",
        options: [
          { id: "a", text: "Hacktivism" },
          { id: "b", text: "Phishing", misconception: "mc-f5-1a-phishing-vs-malware" },
          { id: "c", text: "Cetak rompak", misconception: "mc-f5-1a-piracy-vs-hacking" },
          { id: "d", text: "Spam" },
        ],
        answer: "a",
        explanation: "Hacktivism ialah gabungan hacking dan aktivisme: penggodaman dilakukan untuk menyokong sesuatu perjuangan. Phishing pula menipu mangsa supaya mendedahkan maklumat.",
      },
      {
        id: "f5-1.1.1-q15",
        kind: "sort",
        skill: "analyse",
        prompt: "Kelaskan setiap situasi kepada contoh jenayah siber yang betul.",
        buckets: [
          { id: "b1", label: "Penipuan" },
          { id: "b2", label: "Ugutan" },
          { id: "b3", label: "Pelanggaran hak cipta" },
        ],
        cards: [
          { id: "c1", text: "Pembeli membayar telefon di laman web palsu dan telefon itu tidak pernah sampai", bucket: "b1" },
          { id: "c2", text: "Mangsa diminta membayar yuran untuk menerima hadiah yang tidak wujud", bucket: "b1" },
          { id: "c3", text: "Seseorang memaksa mangsa membayar wang, jika tidak gambarnya akan disebarkan", bucket: "b2" },
          { id: "c4", text: "Mesej menyatakan data syarikat akan dipadam jika wang tidak dihantar", bucket: "b2" },
          { id: "c5", text: "Filem baharu dimuat naik untuk ditonton orang ramai tanpa izin pemiliknya", bucket: "b3" },
          { id: "c6", text: "Salinan perisian dikongsi secara haram di Internet", bucket: "b3" },
        ],
        explanation: "Penipuan memperdaya mangsa supaya menyerahkan wang dengan rela, ugutan menakutkan mangsa supaya membayar, manakala pelanggaran hak cipta menyalin atau mengedar karya orang lain tanpa izin.",
      },
      {
        id: "f5-1.1.1-q16",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan pernyataan berikut kepada telefon biasa zaman dahulu atau telefon pintar.",
        buckets: [
          { id: "b1", label: "Telefon biasa dahulu" },
          { id: "b2", label: "Telefon pintar" },
        ],
        cards: [
          { id: "c1", text: "Digunakan untuk membuat panggilan dan menghantar teks sahaja", bucket: "b1" },
          { id: "c2", text: "Tidak mempunyai ciri-ciri sebuah komputer", bucket: "b1" },
          { id: "c3", text: "Mempunyai sistem pengoperasian seperti Android atau iOS", bucket: "b2" },
          { id: "c4", text: "Menggabungkan ciri-ciri komputer dan telefon", bucket: "b2" },
          { id: "c5", text: "Boleh dipasang dengan aplikasi media sosial", bucket: "b2" },
        ],
        explanation: "Kemajuan sistem pengoperasian menjadikan telefon lebih daripada alat panggilan. Telefon pintar ialah gabungan komputer dengan telefon biasa.",
      },
      {
        id: "f5-1.1.1-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sebuah syarikat menjalankan kajian untuk menghasilkan storan yang lebih baik. Antara projek berikut, yang manakah **bukan** kajian dalam teknologi storan?",
        options: [
          { id: "a", text: "Menukar bahan binaan cakera supaya lebih tahan lama" },
          { id: "b", text: "Menambah bilangan nombor IP bagi peranti elektronik" },
          { id: "c", text: "Mengecilkan saiz peranti tanpa mengurangkan kapasitinya" },
          { id: "d", text: "Meningkatkan kelajuan menyimpan dan membaca data" },
        ],
        answer: "b",
        explanation: "Kajian storan tertumpu pada kapasiti, bahan binaan cakera, saiz peranti dan kelajuan. Bilangan nombor IP ialah hal teknologi rangkaian.",
      },
    ],
  },

  // =========================================================================
  // 2. f5-1.1.2 — Aktiviti Tidak Beretika dalam Pengkomputeran
  // =========================================================================
  {
    id: "f5-1.1.2",
    code: "1.1.2",
    title: "Aktiviti Tidak Beretika dalam Pengkomputeran",
    titleMs: "Aktiviti Tidak Beretika dalam Pengkomputeran",
    game: "odd-one-out",
    objective:
      "Mengenal pasti tujuh komponen etika pengkomputeran serta membezakan perlakuan beretika daripada aktiviti tidak beretika berdasarkan 10 panduan Institut Etika Komputer.",
    draw: 10,
    items: [
      {
        id: "f5-1.1.2-q01",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Tiga daripada pilihan berikut merupakan antara tujuh komponen penting etika dalam pengkomputeran. Pilih satu pilihan yang TIDAK termasuk dalam komponen tersebut.",
        options: [
          { id: "a", text: "Kejujuran" },
          { id: "b", text: "Keuntungan komersial" },
          { id: "c", text: "Profesional" },
          { id: "d", text: "Patuh kepada undang-undang" },
        ],
        answer: "b",
        explanation:
          "Tujuh komponen penting etika dalam pengkomputeran ialah Kejujuran, Hormat, Keyakinan, Profesional, Tanggungjawab, Komunikasi dan Patuh kepada undang-undang.",
      },
      {
        id: "f5-1.1.2-q02",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Tiga daripada situasi berikut merupakan aktiviti TIDAK beretika dalam pengkomputeran, manakala satu situasi adalah beretika. Kenal pasti situasi yang beretika itu.",
        options: [
          {
            id: "a",
            text: "Meminta izin pemilik komputer riba terlebih dahulu sebelum menggunakan komputernya untuk mencetak tugasan",
          },
          {
            id: "b",
            text: "Menyalin kod laman web orang lain, mengubah suai sedikit warna dan menerbitkannya sebagai karya sendiri",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "c",
            text: "Majikan membaca e-mel peribadi pekerjanya secara senyap tanpa pengetahuan pekerja tersebut",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "d",
            text: "Membuat salinan perisian berhak cipta untuk diberikan secara percuma kepada rakan sekelas",
            misconception: "mc-f5-1a-ethics-permission",
          },
        ],
        answer: "a",
        explanation:
          "Meminta kebenaran pemilik sebelum menggunakan sumber komputernya mematuhi panduan ke-7 Institut Etika Komputer (tidak menggunakan sumber komputer pengguna lain tanpa kebenaran).",
      },
      {
        id: "f5-1.1.2-q03",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Organisasi manakah yang mencadangkan 10 panduan etika sebagai rujukan standard bagi mengawal perlakuan semua pengguna komputer?",
        options: [
          { id: "a", text: "Institut Etika Komputer (Computer Ethics Institute)" },
          {
            id: "b",
            text: "Public Security Bureau (PSB)",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          { id: "c", text: "The Wharton School of Business" },
          {
            id: "d",
            text: "Suruhanjaya Komunikasi dan Multimedia Malaysia (SKMM)",
          },
        ],
        answer: "a",
        explanation:
          "Sepuluh panduan etika pengguna komputer dalam Jadual 1.1.1 telah dicadangkan oleh Institut Etika Komputer (Computer Ethics Institute).",
      },
      {
        id: "f5-1.1.2-q21",
        kind: "mcq",
        skill: "analyse",
        prompt: "Tiga tindakan berikut melanggar larangan menggunakan komputer untuk menjadi **saksi palsu**. Pilih SATU tindakan yang melanggar panduan **lain**.",
        options: [
          { id: "a", text: "Menghantar e-mel yang menuduh rakan mencuri, walaupun tuduhan itu tidak benar" },
          { id: "b", text: "Menggunakan komputer orang lain tanpa meminta izin" },
          { id: "c", text: "Mengubah maklumat profil seseorang supaya namanya buruk" },
          { id: "d", text: "Menyebarkan berita palsu tentang seseorang di media sosial" },
        ],
        answer: "b",
        explanation: "Tiga tindakan pertama menyebarkan maklumat yang tidak benar. Menggunakan komputer orang lain tanpa izin pula ialah menggunakan sumber komputer tanpa kebenaran.",
      },
      {
        id: "f5-1.1.2-q05",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Seorang pembangun perisian menghasilkan permainan video untuk kanak-kanak tanpa menapis unsur keganasan melampau yang memberi kesan negatif kepada emosi mereka. Panduan etika manakah yang diabaikan?",
        options: [
          {
            id: "a",
            text: "Mempertimbangkan kesan sosial daripada program dan sistem yang dibangunkan",
          },
          {
            id: "b",
            text: "Tidak menggunakan sumber komputer pengguna lain tanpa kebenaran",
          },
          {
            id: "c",
            text: "Dilarang menceroboh ke dalam fail komputer pengguna yang lain",
          },
          {
            id: "d",
            text: "Dilarang menggunakan harta intelek orang lain sebagai hak milik",
            misconception: "mc-f5-1a-ethics-permission",
          },
        ],
        answer: "a",
        explanation:
          "Panduan ke-9 Institut Etika Komputer menuntut pembangun perisian mempertimbangkan kesan sosial daripada program atau sistem yang dibangunkan terhadap masyarakat, khususnya kanak-kanak.",
      },
      {
        id: "f5-1.1.2-q06",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Tiga pernyataan di bawah selaras dengan panduan ke-10 (menggunakan komputer dengan pertimbangan dan menghormati pengguna lain), KECUALI satu. Yang manakah ganjil?",
        options: [
          {
            id: "a",
            text: "Berbudi bahasa dan mengelakkan bahasa kesat semasa berkomunikasi di Internet",
          },
          {
            id: "b",
            text: "Bertimbang rasa dan sabar membantu pengguna komputer baharu yang masih belajar menggunakan aplikasi",
          },
          {
            id: "c",
            text: "Menghormati masa, sumber serta ruang peribadi pengguna lain dalam talian",
          },
          {
            id: "d",
            text: "Menghantar e-mel promosi secara pukal (spam) kepada ribuan pengguna yang tidak dikenali",
          },
        ],
        answer: "d",
        explanation:
          "Menghantar iklan spam tanpa kebenaran kepada orang yang tidak dikenali mengganggu ruang peribadi, masa dan sumber pengguna lain.",
      },
      {
        id: "f5-1.1.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Antara yang berikut, situasi manakah yang merupakan pelanggaran panduan 'Dilarang menceroboh ke dalam fail komputer pengguna yang lain'?",
        options: [
          {
            id: "a",
            text: "Membaca mesej peribadi dan mengintip folder dokumen dalam komputer rakan tanpa kebenarannya",
          },
          {
            id: "b",
            text: "Memasang perisian sumber terbuka pada komputer peribadi sendiri",
          },
          {
            id: "c",
            text: "Berkongsi poster kempen derma rasmi sekolah di kumpulan kelas dengan izin pentadbir",
          },
          {
            id: "d",
            text: "Membeli lesen tulen perisian penyuntingan grafik untuk kegunaan kelab",
          },
        ],
        answer: "a",
        explanation:
          "Mengintip fail atau membaca mesej peribadi orang lain tanpa kebenaran merupakan pencerobohan privasi yang dilarang di bawah panduan ke-3 Institut Etika Komputer.",
      },
      {
        id: "f5-1.1.2-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Syarikat X membeli 5 lesen sah bagi satu perisian reka bentuk tetapi memasangnya pada 20 buah komputer pejabat. Pilih penilaian yang paling tepat.",
        options: [
          {
            id: "a",
            text: "Beretika kerana syarikat tersebut telah membayar sekurang-kurangnya 5 lesen asal",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "b",
            text: "Tidak beretika dan melanggar syarat hak cipta kerana bilangan perkakasan melebihi jumlah lesen yang dibenarkan",
          },
          {
            id: "c",
            text: "Beretika selagi komputer-komputer tersebut berada di dalam bangunan pejabat yang sama",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "d",
            text: "Hanya dikira salah jika syarikat menjual semula perisian tersebut kepada orang awam",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
        ],
        answer: "b",
        explanation:
          "Menyalin atau memasang perisian berlesen melebihi had bilangan perkakasan yang ditetapkan melanggar hak cipta serta panduan etika ke-6 (menyalin perisian tanpa kebenaran).",
      },
      {
        id: "f5-1.1.2-q22",
        kind: "mcq",
        skill: "recall",
        prompt: "Tiga daripada badan berikut menangani isu keselamatan siber di Malaysia. Pilih SATU yang **tidak**.",
        options: [
          { id: "a", text: "CyberSecurity Malaysia" },
          { id: "b", text: "Suruhanjaya Komunikasi dan Multimedia Malaysia (SKMM)" },
          { id: "c", text: "Cyber999" },
          { id: "d", text: "Lembaga Hasil Dalam Negeri (LHDN)" },
        ],
        answer: "d",
        explanation: "LHDN menguruskan cukai. SKMM, CyberSecurity Malaysia dan Cyber999 menangani isu multimedia dan keselamatan siber.",
      },
      {
        id: "f5-1.1.2-q10",
        kind: "multi",
        skill: "recall",
        prompt:
          "Pilih SEMUA komponen yang termasuk dalam tujuh komponen penting etika dalam pengkomputeran.",
        options: [
          { id: "a", text: "Hormat" },
          { id: "b", text: "Keyakinan" },
          { id: "c", text: "Tanggungjawab" },
          { id: "d", text: "Komunikasi" },
          {
            id: "e",
            text: "Monopoli pasaran",
          },
          {
            id: "f",
            text: "Kerahsiaan mutlak tanpa undang-undang",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Hormat, Keyakinan, Tanggungjawab dan Komunikasi, bersama-sama Kejujuran, Profesional dan Patuh kepada undang-undang, melengkapkan tujuh komponen penting etika dalam pengkomputeran. Monopoli pasaran dan kerahsiaan mutlak tanpa undang-undang bukan komponen etika.",
      },
      {
        id: "f5-1.1.2-q11",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Berdasarkan latihan pengukuhan buku teks dan panduan Institut Etika Komputer, pilih SEMUA tindakan yang dikategorikan sebagai TIDAK beretika.",
        options: [
          {
            id: "a",
            text: "Mencipta perisian virus dan menyebarkannya untuk memanipulasi fail pengguna lain",
          },
          {
            id: "b",
            text: "Memuat turun perisian tidak sah ke dalam komputer sekolah sehingga mengganggu fungsinya",
          },
          {
            id: "c",
            text: "Mengkomersialkan perisian harta intelek orang lain tanpa kebenaran penciptanya",
          },
          {
            id: "d",
            text: "Membangunkan perisian pendidikan kanak-kanak yang menerapkan nilai murni",
          },
          {
            id: "e",
            text: "Meminta kebenaran rakan sebelum meminjam komputer ribanya",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Mencipta virus (panduan 1), memuat turun perisian tidak sah ke komputer pihak lain (panduan 2) dan mengkomersialkan harta intelek orang lain tanpa izin (panduan 8) ialah aktiviti tidak beretika. Membangunkan perisian pendidikan yang menerapkan nilai murni dan meminta kebenaran sebelum meminjam komputer rakan ialah tindakan beretika.",
      },
      {
        id: "f5-1.1.2-q12",
        kind: "multi",
        skill: "understand",
        prompt:
          "Pilih SEMUA langkah beretika dan berwaspada yang wajar diamalkan oleh pengguna bagi mengelakkan diri daripada menjadi mangsa e-mel phishing.",
        options: [
          {
            id: "a",
            text: "Menyemak kesahihan alamat e-mel penghantar dan tidak menekan pautan yang mencurigakan",
          },
          {
            id: "b",
            text: "Tidak mendedahkan nombor kad kredit, nama log masuk atau kata laluan melalui balasan e-mel",
          },
          {
            id: "c",
            text: "Melaporkan e-mel penipuan kepada pihak bank atau saluran aduan seperti Cyber999",
          },
          {
            id: "d",
            text: "Membalas e-mel tersebut dengan kata laluan sebenar untuk menguji ketulenan laman web",
            misconception: "mc-f5-1a-phishing-response",
          },
          {
            id: "e",
            text: "Memajukan e-mel phishing itu kepada rakan-rakan lain supaya mereka turut mengisi butiran",
            misconception: "mc-f5-1a-phishing-response",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Institusi perbankan tidak meminta kata laluan menerusi e-mel; pengguna perlu menyemak penghantar, merahsiakan kelayakan log masuk dan melaporkan cubaan phishing. Membalas dengan kata laluan sebenar atau memajukan e-mel itu kepada rakan hanya membantu penipu.",
      },
      {
        id: "f5-1.1.2-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah yang dimaksudkan dengan **etika dalam pengkomputeran**?",
        options: [
          { id: "a", text: "Standard panduan untuk mengawal perlakuan pengguna komputer supaya lebih bermoral" },
          { id: "b", text: "Peraturan pihak berkuasa untuk menjatuhkan hukuman kepada pesalah dalam talian" },
          { id: "c", text: "Kaedah menukar teks biasa kepada kod rahsia supaya data pengguna tidak dapat dibaca" },
          { id: "d", text: "Perlindungan bagi karya kreatif yang diberikan kepada penciptanya untuk tempoh tertentu" },
        ],
        answer: "a",
        explanation: "Etika membimbing tingkah laku supaya bermoral. Peraturan yang membawa hukuman ialah undang-undang siber, dan perlindungan karya ialah hak cipta.",
      },
      {
        id: "f5-1.1.2-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Kamal mengambil data kad kredit pelanggan melalui komputer kedai, kemudian menggunakannya untuk mendapatkan wang. Panduan etika manakah yang paling tepat menerangkan kesalahan ini?",
        options: [
          { id: "a", text: "Dilarang menggunakan komputer untuk bertindak sebagai saksi palsu" },
          { id: "b", text: "Dilarang menggunakan harta intelek orang lain sebagai hak milik" },
          { id: "c", text: "Dilarang menggunakan komputer untuk mencuri" },
          { id: "d", text: "Mempertimbangkan kesan sosial daripada program yang dibangunkan" },
        ],
        answer: "c",
        explanation: "Mengambil data peribadi untuk mendapatkan sumber kewangan ialah kecurian dengan menggunakan komputer. Saksi palsu pula melibatkan penyebaran berita tidak benar.",
      },
      {
        id: "f5-1.1.2-q15",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA perbuatan yang melanggar panduan 'Dilarang mengganggu urusan privasi atau tugasan komputer orang lain'.",
        options: [
          { id: "a", text: "Memuat turun perisian tidak sah ke komputer rakan sehingga komputer itu tidak berfungsi dengan baik" },
          { id: "b", text: "Mengganggu hak urusan peribadi orang lain melalui komputer" },
          { id: "c", text: "Menutup atur cara yang sedang digunakan oleh rakan sehingga kerjanya hilang" },
          { id: "d", text: "Memasang perisian tulen pada komputer sendiri" },
          { id: "e", text: "Meminta izin sebelum menggunakan komputer kakak", misconception: "mc-f5-1a-ethics-permission" },
        ],
        answer: ["a", "b", "c"],
        explanation: "Panduan ini melindungi dua perkara: urusan peribadi seseorang dan kerja yang dibuat pada komputernya. Komputer yang terganggu fungsinya turut mengganggu tugasan pemiliknya.",
      },
      {
        id: "f5-1.1.2-q16",
        kind: "mcq",
        skill: "understand",
        prompt: "Seorang murid mencipta virus dan menghantarnya kepada rakan sekelas supaya fail mereka rosak. Panduan etika manakah yang dilanggar?",
        options: [
          { id: "a", text: "Dilarang menggunakan atau menyalin perisian orang lain tanpa kebenaran pemiliknya" },
          { id: "b", text: "Tidak menggunakan sumber komputer pengguna lain tanpa kebenaran" },
          { id: "c", text: "Dilarang menggunakan harta intelek orang lain sebagai hak milik" },
          { id: "d", text: "Dilarang menggunakan komputer dengan niat untuk membahayakan orang lain" },
        ],
        answer: "d",
        explanation: "Niat merosakkan data atau fail pengguna lain menjadikan perbuatan ini membahayakan orang lain, iaitu perkara pertama yang dilarang dalam panduan etika.",
      },
      {
        id: "f5-1.1.2-q17",
        kind: "mcq",
        skill: "analyse",
        prompt: "Lina menukar nama pada sebuah permainan komputer ciptaan Farid, lalu menjualnya sebagai ciptaannya sendiri. Panduan etika manakah yang paling tepat bagi kes ini?",
        options: [
          { id: "a", text: "Dilarang menggunakan harta intelek orang lain sebagai hak milik" },
          { id: "b", text: "Dilarang mengganggu urusan privasi atau tugasan komputer orang lain" },
          { id: "c", text: "Dilarang menceroboh ke dalam fail komputer pengguna yang lain" },
          { id: "d", text: "Dilarang menggunakan komputer untuk bertindak sebagai saksi palsu" },
        ],
        answer: "a",
        explanation: "Permainan itu ialah harta intelek Farid. Kesalahan Lina ialah mengaku karya orang lain sebagai milik sendiri dan mengkomersialkannya tanpa izin.",
      },
      {
        id: "f5-1.1.2-q18",
        kind: "mcq",
        skill: "recall",
        prompt: "Mengapakah Suruhanjaya Komunikasi dan Multimedia Malaysia (SKMM) ditubuhkan pada tahun 1998?",
        options: [
          { id: "a", text: "Untuk mencadangkan 10 panduan etika kepada pengguna komputer dunia" },
          { id: "b", text: "Untuk mencipta perisian penyulitan e-mel bagi pengguna Internet" },
          { id: "c", text: "Untuk menjual lesen perisian yang sah kepada sekolah dan syarikat" },
          { id: "d", text: "Untuk mengawal selia peraturan industri berdasarkan kuasa akta" },
        ],
        answer: "d",
        explanation: "SKMM ialah badan pengawal selia. Kuasanya datang daripada akta. Panduan etika pula dicadangkan oleh Institut Etika Komputer.",
      },
      {
        id: "f5-1.1.2-q19",
        kind: "multi",
        skill: "recall",
        prompt: "Senarai Mei Ling tentang tujuh komponen etika pengkomputeran sudah ada Hormat, Keyakinan, Tanggungjawab dan Komunikasi. Pilih SEMUA komponen yang belum disenaraikan.",
        options: [
          { id: "a", text: "Kejujuran" },
          { id: "b", text: "Kelajuan" },
          { id: "c", text: "Profesional" },
          { id: "d", text: "Keuntungan" },
          { id: "e", text: "Patuh kepada undang-undang" },
          { id: "f", text: "Persaingan" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Tujuh komponen itu ialah Kejujuran, Hormat, Keyakinan, Profesional, Tanggungjawab, Komunikasi dan Patuh kepada undang-undang. Kelajuan, keuntungan dan persaingan bukan nilai etika.",
      },
      {
        id: "f5-1.1.2-q20",
        kind: "multi",
        skill: "analyse",
        prompt: "Pilih SEMUA tindakan yang mematuhi panduan ke-10, iaitu menunjukkan pertimbangan dan menghormati pengguna lain.",
        options: [
          { id: "a", text: "Membantu datuk yang baru belajar menghantar e-mel dengan sabar" },
          { id: "b", text: "Menggunakan bahasa kesat kerana kalah dalam permainan dalam talian" },
          { id: "c", text: "Membalas komen orang yang tidak sependapat dengan bahasa yang sopan" },
          { id: "d", text: "Masuk ke dalam kumpulan sembang peribadi orang lain tanpa dijemput" },
          { id: "e", text: "Tidak menghantar fail besar berulang kali supaya masa dan sumber orang lain tidak dibazirkan" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Panduan ini meminta kita berbudi bahasa, menghormati ruang peribadi, masa dan sumber orang lain, serta bertimbang rasa dengan pengguna baharu.",
      },
      {
        id: "f5-1.1.2-q23",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap tindakan menggunakan komputer.",
        buckets: [
          { id: "b1", label: "Beretika" },
          { id: "b2", label: "Tidak beretika" },
        ],
        cards: [
          { id: "c1", text: "Meminta izin sebelum menggunakan komputer rakan", bucket: "b1" },
          { id: "c2", text: "Menyatakan sumber gambar yang diambil dari Internet", bucket: "b1" },
          { id: "c3", text: "Membaca mesej peribadi orang lain tanpa izin", bucket: "b2" },
          { id: "c4", text: "Memasang perisian tanpa lesen", bucket: "b2" },
          { id: "c5", text: "Menyebarkan berita palsu", bucket: "b2" },
        ],
        explanation: "Pengguna yang beretika menghormati privasi, hak milik dan kebenaran. Tindakan yang merugikan orang lain adalah tidak beretika.",
      },
    ],
  },

  // =========================================================================
  // 3. f5-1.1.3 — Keperluan Keselamatan Data dalam Rangkaian Komputer
  // =========================================================================
  {
    id: "f5-1.1.3",
    code: "1.1.3",
    title: "Keperluan Keselamatan Data dalam Rangkaian Komputer",
    titleMs: "Keperluan Keselamatan Data dalam Rangkaian Komputer",
    game: "match-up",
    objective:
      "Menjelaskan keperluan keselamatan data dalam rangkaian komputer serta memadankan langkah keselamatan (encrypted email, double verification, password dan biometrik) dengan fungsinya.",
    draw: 8,
    items: [
      {
        id: "f5-1.1.3-q17",
        kind: "sort",
        skill: "understand",
        prompt: "Asingkan setiap keterangan mengikut langkah keselamatan data.",
        buckets: [
          { id: "b1", label: "Kata laluan" },
          { id: "b2", label: "Dua pengesahan" },
          { id: "b3", label: "Penyulitan e-mel" },
        ],
        cards: [
          { id: "c1", text: "Gabungan 8 hingga 12 huruf, nombor dan simbol", bucket: "b1" },
          { id: "c2", text: "Tidak menggunakan nama atau tarikh lahir", bucket: "b1" },
          { id: "c3", text: "Nombor kunci keselamatan diminta selepas kata laluan", bucket: "b2" },
          { id: "c4", text: "Kandungan e-mel ditukar supaya orang lain tidak dapat membacanya", bucket: "b3" },
        ],
        explanation: "Kata laluan ialah lapisan pertama. Dua pengesahan menambah satu lagi lapisan. Penyulitan melindungi kandungan mesej.",
      },
      {
        id: "f5-1.1.3-q02",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan contoh aplikasi atau elemen berikut dengan kategori langkah keselamatan yang betul.",
        pairs: [
          {
            id: "p1",
            left: "SafeGmail, Hushmail dan RMail",
            right: "Perkhidmatan penghantaran e-mel secara disulitkan (encrypted email)",
          },
          {
            id: "p2",
            left: "W#uy4266",
            right: "Contoh binaan kata laluan kukuh sepanjang 8 aksara",
          },
          {
            id: "p3",
            left: "Tarikh lahir dan nombor kad pengenalan",
            right: "Maklumat peribadi yang mesti dielakkan semasa membina kata laluan",
          },
          {
            id: "p4",
            left: "Kata laluan + kod kunci keselamatan tambahan",
            right: "Komponen bagi melengkapkan kaedah dua lapisan pengesahan",
          },
        ],
        explanation: "`W#uy4266` kukuh kerana mencampurkan huruf besar, huruf kecil, simbol dan nombor. Tarikh lahir dan nombor kad pengenalan mudah diteka, jadi elakkan. Kod kunci tambahan menjadi lapisan kedua jika kata laluan bocor.",
      },
      {
        id: "f5-1.1.3-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan kelemahan keselamatan berikut dengan risiko ancaman yang mudah berlaku.",
        pairs: [
          {
            id: "p1",
            left: "Hanya bergantung pada satu lapisan kata laluan",
            right: "Akaun terus dapat diceroboh sebaik sahaja kata laluan berjaya diteka penggodam",
          },
          {
            id: "p2",
            left: "Melakukan transaksi perbankan menerusi Wi-Fi awam terbuka",
            right: "Data komunikasi rangkaian mudah dipintas oleh peranti khusus penggodam",
          },
          {
            id: "p3",
            left: "Menghantar dokumen sulit melalui e-mel biasa tanpa penyulitan",
            right: "Kandungan mesej dapat dibaca terus dalam bentuk teks asal jika dipintas",
          },
          {
            id: "p4",
            left: "Menggunakan nama sendiri sebagai kata laluan",
            right: "Kebarangkalian kata laluan diteka oleh penceroboh menjadi sangat tinggi",
          },
        ],
        explanation: "Hanya bergantung pada satu lapisan kata laluan merujuk kepada akaun terus dapat diceroboh sebaik sahaja kata laluan berjaya diteka penggodam; Melakukan transaksi perbankan menerusi Wi-Fi awam terbuka merujuk kepada data komunikasi rangkaian mudah dipintas oleh peranti khusus penggodam; Menghantar dokumen sulit melalui e-mel biasa tanpa penyulitan merujuk kepada kandungan mesej dapat dibaca terus dalam bentuk teks asal jika dipintas.",
      },
      {
        id: "f5-1.1.3-q18",
        kind: "multi",
        skill: "apply",
        prompt: "Farid mahu melindungi akaun e-melnya. Pilih SEMUA tindakan yang baik.",
        options: [
          { id: "a", text: "Menggunakan nama sendiri dan tahun lahir" },
          { id: "b", text: "Menggunakan kata laluan sepanjang 8 hingga 12 aksara" },
          { id: "c", text: "Mengaktifkan dua pengesahan" },
          { id: "d", text: "Menggabungkan huruf, nombor dan simbol dalam kata laluan" },
          { id: "e", text: "Menggunakan nombor kad pengenalan supaya mudah diingat" },
        ],
        answer: ["b", "c", "d"],
        explanation: "Maklumat peribadi mudah diteka. Kata laluan yang bercampur dan dua pengesahan menjadikan akaun lebih sukar diceroboh.",
      },
      {
        id: "f5-1.1.3-q05",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan perkhidmatan atau istilah keselamatan berikut dengan peranannya dalam rangkaian komputer.",
        pairs: [
          {
            id: "p1",
            left: "infoencrypt dan iSafeguard",
            right: "Penyelesaian laman web bagi penghantaran e-mel yang disulitkan",
          },
          {
            id: "p2",
            left: "Nombor kunci keselamatan kedua",
            right: "Penghalang tambahan selepas lapisan kata laluan pertama berjaya dilepasi",
          },
          {
            id: "p3",
            left: "Panjang 8 hingga 12 aksara bercampur",
            right: "Menurunkan kebarangkalian penggodam meneka gabungan kata laluan",
          },
          {
            id: "p4",
            left: "Transaksi kewangan dalam talian",
            right: "Aktiviti rangkaian bernilai tinggi yang memerlukan perlindungan daripada pintasan",
          },
        ],
        explanation: "Kata laluan yang panjang dan bercampur lebih sukar diteka, dan nombor kunci kedua masih menghalang penggodam yang sudah tahu kata laluan itu. E-mel yang disulitkan pula tidak dapat dibaca walaupun dipintas.",
      },
      {
        id: "f5-1.1.3-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Berdasarkan buku teks Sains Komputer Tingkatan 5, apakah ciri kata laluan (password) yang baik bagi menghalang pencerobohan akaun?",
        options: [
          {
            id: "a",
            text: "Menggunakan nombor kad pengenalan sendiri supaya mudah diingati",
            misconception: "mc-f5-1a-weak-password",
          },
          {
            id: "b",
            text: "Terdiri daripada gabungan huruf, simbol dan nombor antara 8 hingga 12 aksara",
          },
          {
            id: "c",
            text: "Menggunakan tarikh lahir dengan panjang tepat 4 aksara angka sahaja",
            misconception: "mc-f5-1a-weak-password",
          },
          {
            id: "d",
            text: "Menggunakan nama penuh pengguna dalam huruf kecil tanpa sebarang simbol",
            misconception: "mc-f5-1a-weak-password",
          },
        ],
        answer: "b",
        explanation:
          "Kata laluan yang baik dibina daripada gabungan huruf, simbol dan nombor dengan panjang antara 8 hingga 12 aksara (contohnya W#uy4266) serta tidak menggunakan maklumat peribadi.",
      },
      {
        id: "f5-1.1.3-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah kaedah dua pengesahan (double verification) melindungi akaun pengguna sekiranya penggodam berjaya mencuri kata laluan?",
        options: [
          {
            id: "a",
            text: "Penggodam perlu menaip kata laluan yang dicuri itu sebanyak dua kali berturut-turut tanpa sebarang kesilapan",
            misconception: "mc-f5-1a-double-verification",
          },
          {
            id: "b",
            text: "Sistem akan menukar e-mel pengguna kepada teks biasa secara automatik",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "c",
            text: "Penggodam masih perlu melepasi lapisan kedua seperti nombor kunci keselamatan atau pengesahan biometrik",
          },
          {
            id: "d",
            text: "Kata laluan tidak lagi diperlukan sama sekali apabila dua pengesahan diaktifkan",
            misconception: "mc-f5-1a-double-verification",
          },
        ],
        answer: "c",
        explanation:
          "Dalam Rajah 1.1.3, akses akaun memerlukan Kata Laluan + Nombor Kunci Keselamatan Lain (atau biometrik). Tanpa lapisan kedua, penceroboh tetap gagal memasuki akaun.",
      },
      {
        id: "f5-1.1.3-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Antara pilihan kata laluan berikut, yang manakah PALING menepati garis panduan keselamatan kata laluan bagi seorang murid bernama Aiman yang lahir pada tahun 2009?",
        options: [
          {
            id: "a",
            text: "Aiman2009",
            misconception: "mc-f5-1a-weak-password",
          },
          {
            id: "b",
            text: "090512105431",
            misconception: "mc-f5-1a-weak-password",
          },
          {
            id: "c",
            text: "K@t79mP#42",
          },
          {
            id: "d",
            text: "a#12",
            misconception: "mc-f5-1a-weak-password",
          },
        ],
        answer: "c",
        explanation:
          "K@t79mP#42 mempunyai 10 aksara (dalam julat 8–12 aksara), menggabungkan huruf besar, huruf kecil, nombor serta simbol, dan bebas daripada maklumat peribadi Aiman.",
      },
      {
        id: "f5-1.1.3-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kecurian maklumat peribadi mudah berlaku apabila pengguna melayari Internet dan log masuk akaun perbankan menggunakan Wi-Fi terbuka di tempat awam?",
        options: [
          {
            id: "a",
            text: "Trafik data pada Wi-Fi awam yang tidak disulitkan mudah dipintas oleh penjenayah siber pada rangkaian yang sama",
          },
          {
            id: "b",
            text: "Wi-Fi awam lebih perlahan, jadi laman web bank tidak sempat menyulitkan data sebelum sesi log masuk tamat",
          },
          {
            id: "c",
            text: "Bank menyekat semua sambungan daripada Wi-Fi awam, jadi pengguna terpaksa menggunakan laman web tiruan yang tidak selamat",
          },
          {
            id: "d",
            text: "Perkhidmatan Wi-Fi awam menghalang penggunaan huruf besar dalam kata laluan",
          },
        ],
        answer: "a",
        explanation:
          "Pada Wi-Fi awam yang tidak disulitkan, penggodam dalam rangkaian yang sama boleh memintas data atau menghantar malware. Elakkan urusan perbankan pada rangkaian seperti ini.",
      },
      {
        id: "f5-1.1.3-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Manakah antara berikut merupakan contoh perkhidmatan yang membolehkan pengguna menghantar e-mel yang disulitkan (encrypted email)?",
        options: [
          { id: "a", text: "SafeGmail, Hushmail dan RMail" },
          { id: "b", text: "DEV C++, Turbo C dan javac" },
          { id: "c", text: "Adobe Photoshop dan SharePoint" },
          { id: "d", text: "DRAM dan ROM" },
        ],
        answer: "a",
        explanation:
          "Buku teks menyenaraikan SafeGmail, RMail, infoencrypt, Hushmail, iSafeguard dan safe-mail.net sebagai penyelesaian penghantaran e-mel secara disulitkan.",
      },
      {
        id: "f5-1.1.3-q11",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah isu keselamatan data dalam rangkaian komputer perlu diberi perhatian?",
        options: [
          { id: "a", text: "Kelemahannya menyebabkan komputer tidak dapat dihidupkan tanpa kata laluan yang betul" },
          { id: "b", text: "Rangkaian yang selamat tidak lagi memerlukan sebarang kata laluan atau pengesahan pengguna" },
          { id: "c", text: "Kelemahannya memudahkan penjenayah memintas rangkaian dan mencuri maklumat" },
          { id: "d", text: "Rangkaian yang selamat menjadikan semua e-mel dihantar dengan lebih laju" },
        ],
        answer: "c",
        explanation: "E-mel dan transaksi kewangan bergerak melalui rangkaian. Jika rangkaian lemah, penjenayah boleh memintas data di tengah jalan dan mencuri maklumat peribadi.",
      },
      {
        id: "f5-1.1.3-q12",
        kind: "mcq",
        skill: "apply",
        prompt: "Empat akaun mempunyai lapisan pengesahan yang berbeza. Akaun manakah yang **paling sukar** diceroboh?",
        options: [
          { id: "a", text: "Akaun Siti: kata laluan yang panjang dan ditukar setiap bulan sahaja" },
          { id: "b", text: "Akaun Tan: kata laluan, nombor kunci keselamatan dan biometrik" },
          { id: "c", text: "Akaun Raj: kata laluan yang sama ditaip sebanyak dua kali semasa log masuk", misconception: "mc-f5-1a-double-verification" },
          { id: "d", text: "Akaun Aida: kata laluan dan nombor kunci keselamatan" },
        ],
        answer: "b",
        explanation: "Kira lapisan yang berbeza, bukan berapa kali menaip. Akaun Tan mempunyai tiga lapisan, jadi penceroboh perlu melepasi tiga halangan yang berlainan.",
      },
      {
        id: "f5-1.1.3-q13",
        kind: "mcq",
        skill: "analyse",
        prompt: "Salmah memilih kata laluan `salmah7`. Apakah **dua** kelemahan kata laluan ini?",
        options: [
          { id: "a", text: "Mengandungi nombor dan lebih daripada 12 aksara" },
          { id: "b", text: "Mengandungi namanya sendiri dan kurang daripada 8 aksara" },
          { id: "c", text: "Mengandungi namanya sendiri dan lebih daripada 12 aksara" },
          { id: "d", text: "Mengandungi nombor dan tidak mengandungi huruf besar", misconception: "mc-f5-1a-weak-password" },
        ],
        answer: "b",
        explanation: "`salmah7` hanya 7 aksara dan dibina daripada nama pengguna, jadi mudah diteka. Kata laluan yang baik mempunyai 8 hingga 12 aksara dan mencampurkan huruf, simbol dan nombor.",
      },
      {
        id: "f5-1.1.3-q14",
        kind: "match",
        skill: "apply",
        prompt: "Rizal lahir pada 17 Mei 2009. Padankan setiap kata laluan yang difikirkannya dengan penilaian yang betul.",
        pairs: [
          { id: "p1", left: "`M@9k#2pQ`", right: "Baik: huruf, simbol dan nombor, 8 aksara" },
          { id: "p2", left: "`17052009`", right: "Lemah: dibina daripada tarikh lahir", misconception: "mc-f5-1a-weak-password" },
          { id: "p3", left: "`b&7`", right: "Lemah: terlalu pendek", misconception: "mc-f5-1a-weak-password" },
          { id: "p4", left: "`hujanlebat`", right: "Lemah: huruf sahaja, tiada simbol dan nombor", misconception: "mc-f5-1a-weak-password" },
        ],
        explanation: "Semak tiga perkara: campuran huruf, simbol dan nombor; panjang 8 hingga 12 aksara; dan tiada maklumat peribadi. Kata laluan yang gagal satu sahaja syarat ini sudah lemah.",
      },
      {
        id: "f5-1.1.3-q15",
        kind: "match",
        skill: "apply",
        prompt: "Akaun X hanya menggunakan kata laluan. Akaun Y menggunakan kata laluan dan nombor kunci keselamatan. Padankan setiap keadaan dengan hasilnya.",
        pairs: [
          { id: "p1", left: "Penggodam mengetahui kata laluan Akaun X", right: "Penggodam terus masuk kerana hanya ada satu lapisan" },
          { id: "p2", left: "Penggodam hanya mengetahui kata laluan Akaun Y", right: "Penggodam tersekat pada lapisan kedua", misconception: "mc-f5-1a-double-verification" },
          { id: "p3", left: "Penggodam tidak mengetahui kata laluan Akaun Y", right: "Penggodam tersekat pada lapisan pertama" },
          { id: "p4", left: "Pemilik memasukkan kedua-dua maklumat Akaun Y dengan betul", right: "Pemilik masuk selepas melepasi dua lapisan" },
        ],
        explanation: "Kata laluan ialah lapisan pertama dan nombor kunci keselamatan ialah lapisan kedua. Dua pengesahan masih melindungi akaun walaupun lapisan pertama sudah digodam.",
      },
      {
        id: "f5-1.1.3-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Antara e-mel berikut, yang manakah **paling perlu** disulitkan sebelum dihantar?",
        options: [
          { id: "a", text: "Jemputan Hari Terbuka sekolah kepada semua ibu bapa murid" },
          { id: "b", text: "Pautan berita sukan terkini kepada rakan sepasukan" },
          { id: "c", text: "Jadual waktu bas awam kepada ahli kumpulan lawatan" },
          { id: "d", text: "Salinan kad pengenalan dan nombor akaun kepada peguam" },
        ],
        answer: "d",
        explanation: "Penyulitan e-mel biasanya digunakan bagi maklumat sensitif atau peribadi. Jemputan, berita dan jadual bas memang untuk pengetahuan umum.",
      },
    ],
  },

  // =========================================================================
  // 4. f5-1.1.4 — Penyulitan dan Nyahsulit Data Menggunakan Caesar Cipher
  // =========================================================================
  {
    id: "f5-1.1.4",
    code: "1.1.4",
    title: "Penyulitan dan Nyahsulit Data Menggunakan Caesar Cipher",
    titleMs: "Penyulitan dan Nyahsulit Data Menggunakan Caesar Cipher",
    game: "conversion-sprint",
    objective:
      "Melaksanakan penyulitan (encryption) dan nyahsulit (decryption) teks menggunakan formula Caesar Cipher E_n(x) = (x + n) mod 26 serta membezakan penyulitan simetri dan tidak simetri.",
    draw: 10,
    items: [
      {
        id: "f5-1.1.4-q01",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan (encrypt) teks biasa `SIBER` menggunakan Caesar Cipher dengan nilai anjakan `n = 3`. Taipkan teks sifer yang terhasil.",
        accept: ["VLEHU"],
        inputMode: "text",
        placeholder: "Contoh: ABCDE",
        traps: [
          { answer: "PFYBO", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "UKDGT", misconception: "mc-f5-1a-caesar-off-by-one" },
          { answer: "WMFIV", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Anjakan ke kanan sebanyak 3 huruf: S→V, I→L, B→E, E→H, R→U. Maka teks sifer ialah VLEHU.",
      },
      {
        id: "f5-1.1.4-q02",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyahsulitkan (decrypt) teks sifer `NDQWLQ` daripada aktiviti pencarian harta karun buku teks jika diberi nilai anjakan `n = 3`.",
        accept: ["KANTIN"],
        inputMode: "text",
        placeholder: "Taip teks biasa",
        traps: [
          { answer: "QGTZOT", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "LBOUJO", misconception: "mc-f5-1a-caesar-off-by-one" },
          { answer: "JZMSHM", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Bagi nyahsulit dengan n = 3, tolak 3 kedudukan bagi setiap huruf: N→K, D→A, Q→N, W→T, L→I, Q→N menghasilkan KANTIN.",
      },
      {
        id: "f5-1.1.4-q03",
        kind: "input",
        skill: "apply",
        prompt:
          "Nyahsulitkan teks sifer `NRSHUDVL` menggunakan Caesar Cipher dengan nilai anjakan `n = 3`.",
        accept: ["KOPERASI"],
        inputMode: "text",
        placeholder: "Taip teks biasa",
        traps: [
          { answer: "QUVKXGYO", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "LPQFSBTJ", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Menolak anjakan 3 pada setiap huruf: N→K, R→O, S→P, H→E, U→R, D→A, V→S, L→I membentuk perkataan KOPERASI.",
      },
      {
        id: "f5-1.1.4-q04",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan teks biasa `ZAMAN` menggunakan formula Caesar Cipher `E_3(x) = (x + 3) mod 26` dengan nilai anjakan `n = 3`.",
        accept: ["CDPDQ"],
        inputMode: "text",
        placeholder: "Taip teks sifer",
        traps: [
          { answer: "WXJXK", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "BCOCP", misconception: "mc-f5-1a-caesar-off-by-one" },
          { answer: "ADPDQ", misconception: "mc-f5-1a-caesar-wrap" },
          { answer: "ZDPDQ", misconception: "mc-f5-1a-caesar-wrap" },
        ],
        explanation:
          "Apabila Z dianjak 3 ke kanan mengikut mod 26, ia berpusing semula ke A, B, C (Z→C). Seterusnya A→D, M→P, A→D, N→Q menghasilkan CDPDQ.",
      },
      {
        id: "f5-1.1.4-q05",
        kind: "input",
        skill: "apply",
        prompt:
          "Sulitkan teks biasa `KUIZ` menggunakan Caesar Cipher dengan nilai anjakan `n = 5`.",
        accept: ["PZNE"],
        inputMode: "text",
        placeholder: "Taip teks sifer",
        traps: [
          { answer: "FPDU", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "PZND", misconception: "mc-f5-1a-caesar-wrap" },
          { answer: "OYMD", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Anjakkan setiap huruf 5 kedudukan ke kanan: K→P, U→Z, I→N, dan Z berpusing melalui A, B, C, D ke E. Hasilnya ialah PZNE.",
      },
      {
        id: "f5-1.1.4-q06",
        kind: "input",
        skill: "apply",
        prompt:
          "Diberi teks sifer `EAER` yang telah disulitkan menggunakan Caesar Cipher dengan nilai anjakan `n = 4`. Nyahsulitkan teks sifer tersebut kepada teks biasa.",
        accept: ["AWAN"],
        inputMode: "text",
        placeholder: "Taip teks biasa",
        traps: [
          { answer: "IEIV", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "AXAN", misconception: "mc-f5-1a-caesar-wrap" },
          { answer: "BXBO", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Tolak 4 kedudukan bagi setiap huruf: E→A, A berundur 4 huruf berpusing ke Z, Y, X, W (A→W), E→A, R→N. Maka teks biasa ialah AWAN.",
      },
      {
        id: "f5-1.1.4-q07",
        kind: "input",
        skill: "analyse",
        prompt:
          "Teks biasa `ETIKA` telah disulitkan menggunakan Caesar Cipher menjadi teks sifer `JYNPF`. Berapakah nilai anjakan `n` yang digunakan?",
        accept: ["5", "n=5"],
        inputMode: "numeric",
        placeholder: "Masukkan nombor n",
        traps: [
          { answer: "6", misconception: "mc-f5-1a-caesar-off-by-one" },
          { answer: "4", misconception: "mc-f5-1a-caesar-off-by-one" },
          { answer: "-5", misconception: "mc-f5-1a-caesar-direction" },
        ],
        explanation:
          "Dari huruf E ke J terdapat 5 langkah anjakan ke kanan (F, G, H, I, J), begitu juga A ke F (B, C, D, E, F). Jadi nilai anjakan n ialah 5.",
      },
      {
        id: "f5-1.1.4-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah perbezaan utama antara penyulitan simetri (symmetric encryption) dengan penyulitan tidak simetri (asymmetric encryption)?",
        options: [
          {
            id: "a",
            text: "Penyulitan simetri menggunakan kunci yang sama untuk penyulitan dan nyahsulit, manakala penyulitan tidak simetri menggunakan pasangan kunci yang berlainan",
          },
          {
            id: "b",
            text: "Penyulitan simetri menggunakan dua kunci berbeza, manakala penyulitan tidak simetri menggunakan satu kunci yang sama",
            misconception: "mc-f5-1a-symmetric-vs-asymmetric",
          },
          {
            id: "c",
            text: "Penyulitan simetri tidak menghasilkan teks sifer, manakala penyulitan tidak simetri menghasilkan teks sifer",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "d",
            text: "Penyulitan simetri hanya boleh menyulitkan nombor, manakala penyulitan tidak simetri hanya menyulitkan huruf",
          },
        ],
        answer: "a",
        explanation:
          "Penyulitan simetri menggunakan kunci daripada jenis yang sama bagi kedua-dua proses penyulitan dan nyahsulit, manakala penyulitan tidak simetri menggunakan pasangan kunci yang berbeza.",
      },
      {
        id: "f5-1.1.4-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam bidang kriptografi, apakah istilah bagi data asal yang belum melalui proses penyulitan dan istilah bagi data yang telah ditukar menjadi kod rahsia?",
        options: [
          {
            id: "a",
            text: "Sebelum disulitkan: teks sifer (ciphertext); Selepas disulitkan: teks biasa (plaintext)",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "b",
            text: "Sebelum disulitkan: teks biasa (plaintext); Selepas disulitkan: teks sifer (ciphertext)",
          },
          {
            id: "c",
            text: "Sebelum disulitkan: bytecode; Selepas disulitkan: kod mesin",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "d",
            text: "Sebelum disulitkan: kunci awam; Selepas disulitkan: kunci peribadi",
            misconception: "mc-f5-1a-symmetric-vs-asymmetric",
          },
        ],
        answer: "b",
        explanation:
          "Data asal sebelum disulitkan dipanggil teks biasa (plaintext), manakala hasil pengekodan rahsia yang tidak dapat difahami dipanggil teks sifer (ciphertext).",
      },
      {
        id: "f5-1.1.4-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Dalam formula Caesar Cipher `E_n(x) = (x + n) mod 26`, apakah tujuan operasi `mod 26`?",
        options: [
          {
            id: "a",
            text: "Mengehadkan panjang mesej teks biasa kepada maksimum 26 perkataan sahaja",
          },
          {
            id: "b",
            text: "Memastikan anjakan yang melepasi huruf Z berpusing semula ke huruf A",
          },
          {
            id: "c",
            text: "Mendarabkan bilangan huruf mesej dengan 26 pasangan kunci tidak simetri",
            misconception: "mc-f5-1a-symmetric-vs-asymmetric",
          },
          {
            id: "d",
            text: "Menukarkan setiap aksara abjad kepada nombor perduaan 26-bit",
          },
        ],
        answer: "b",
        explanation:
          "Nilai 26 merujuk jumlah huruf A hingga Z. Operasi mod 26 membolehkan huruf yang dianjak melepasi Z berpusing kembali ke permulaan abjad bermula dengan A.",
      },
      {
        id: "f5-1.1.4-q11",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara yang berikut, yang manakah merupakan empat fungsi utama kriptografi pada masa kini?",
        options: [
          {
            id: "a",
            text: "Memelihara privasi, menjamin ketulenan, memastikan integriti dan mengelakkan penafian (nonrepudiation)",
          },
          {
            id: "b",
            text: "Memampatkan data, menyandarkan fail, memulihkan sistem dan mempercepatkan sambungan rangkaian",
          },
          {
            id: "c",
            text: "Menambah kelajuan jam, mengecilkan saiz storan, menghapuskan virus dan menapis media sosial",
          },
          {
            id: "d",
            text: "Memelihara privasi, menjamin ketersediaan (availability), mempercepatkan capaian dan menyandarkan data secara automatik",
          },
        ],
        answer: "a",
        explanation:
          "Empat fungsi utama kriptografi ialah memelihara privasi (confidentiality), menjamin ketulenan (authentication), memastikan integriti, serta mengelakkan penafian atau penipuan (nonrepudiation).",
      },
      {
        id: "f5-1.1.4-q12",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Mengapakah kaedah Caesar Cipher tidak sesuai digunakan secara tunggal untuk melindungi transaksi perbankan moden yang kritikal?",
        options: [
          {
            id: "a",
            text: "Kerana teks sifer Caesar Cipher mustahil dinyahsulitkan semula oleh penerima asal",
          },
          {
            id: "b",
            text: "Kerana strukturnya terlalu ringkas dengan hanya 25 kemungkinan anjakan abjad sehingga amat mudah dipecahkan",
          },
          {
            id: "c",
            text: "Kerana kaedah ini memerlukan pemproses superkomputer untuk melakukan penambahan",
          },
          {
            id: "d",
            text: "Kerana Caesar Cipher hanya boleh menyulitkan huruf vokal sahaja",
          },
        ],
        answer: "b",
        explanation:
          "Walaupun Caesar Cipher mudah dilaksanakan untuk memahami konsep asas penyulitan penggantian, strukturnya yang sangat ringkas mudah dipecahkan berbanding algoritma moden.",
      },
      {
        id: "f5-1.1.4-q13",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah cabang Sains Komputer yang menangani masalah keselamatan data supaya data tidak dipintas oleh pihak ketiga?",
        options: [
          { id: "a", text: "Kriptografi" },
          { id: "b", text: "Multimedia" },
          { id: "c", text: "Pengaturcaraan" },
          { id: "d", text: "Etika pengkomputeran" },
        ],
        answer: "a",
        explanation: "Kriptografi melindungi data dengan proses seperti penyulitan, contohnya semasa urus niaga perbankan dan log masuk laman web.",
      },
      {
        id: "f5-1.1.4-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Pernyataan manakah yang **betul** tentang asal usul Caesar Cipher?",
        options: [
          { id: "a", text: "Dicipta oleh John Von Neuman dan juga dikenali sebagai cipher shift" },
          { id: "b", text: "Dicipta oleh Julius Caesar dan juga dikenali sebagai penyulitan tidak simetri" },
          { id: "c", text: "Dicipta oleh Julius Caesar dan juga dikenali sebagai cipher shift" },
          { id: "d", text: "Dicipta oleh John Von Neuman dan juga dikenali sebagai penyulitan tidak simetri" },
        ],
        answer: "c",
        explanation: "Nama kaedah ini diambil daripada penciptanya, Julius Caesar. Nama cipher shift pula menggambarkan caranya, iaitu menganjakkan huruf.",
      },
      {
        id: "f5-1.1.4-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah Caesar Cipher dipanggil cipher **penggantian** (substitution)?",
        options: [
          { id: "a", text: "Kunci yang digunakan digantikan dengan kunci baharu selepas setiap huruf" },
          { id: "b", text: "Kedudukan huruf dalam perkataan ditukar tetapi hurufnya masih sama" },
          { id: "c", text: "Setiap huruf teks biasa digantikan dengan digit perduaan 0 dan 1" },
          { id: "d", text: "Setiap huruf teks biasa digantikan dengan huruf lain dalam abjad" },
        ],
        answer: "d",
        explanation: "Penggantian bermaksud huruf asal ditukar dengan huruf yang sepadan selepas anjakan. Contohnya, dengan anjakan 3, setiap A menjadi D.",
      },
      {
        id: "f5-1.1.4-q16",
        kind: "input",
        skill: "apply",
        prompt: "Sulitkan teks biasa `LOGIK` menggunakan Caesar Cipher dengan nilai anjakan `n = 4`. Tulis teks sifernya.",
        accept: ["PSKMO"],
        placeholder: "Teks sifer...",
        traps: [
          { answer: "HKCEG", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "ORJLN", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation: "Setiap huruf bergerak 4 langkah ke kanan: L→P, O→S, G→K, I→M, K→O. Teks sifernya ialah `PSKMO`.",
      },
      {
        id: "f5-1.1.4-q17",
        kind: "input",
        skill: "apply",
        prompt: "Sulitkan teks biasa `WAYAR` menggunakan Caesar Cipher dengan `n = 6`. Ingat bahawa huruf selepas Z berpusing semula ke A.",
        accept: ["CGEGX"],
        placeholder: "Teks sifer...",
        traps: [
          { answer: "QUSUL", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "BFDFW", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation: "W melepasi Z: X, Y, Z, A, B, C, jadi W→C. Y→E juga berpusing. A→G dan R→X. Teks sifernya ialah `CGEGX`.",
      },
      {
        id: "f5-1.1.4-q18",
        kind: "input",
        skill: "apply",
        prompt: "Teks sifer `IFKYFW` dihasilkan dengan Caesar Cipher, `n = 5`. Nyahsulitkan teks itu.",
        accept: ["DAFTAR"],
        placeholder: "Teks biasa...",
        traps: [
          { answer: "NKPDKB", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "EBGUBS", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation: "Untuk nyahsulit, gerakkan setiap huruf 5 langkah ke kiri: I→D, F→A, K→F, Y→T, W→R. Teks biasanya ialah `DAFTAR`.",
      },
      {
        id: "f5-1.1.4-q19",
        kind: "mcq",
        skill: "debug",
        prompt: "Hafiz menyulitkan `BUKU` dengan `n = 2` dan mendapat `ZSIS`. Apakah kesilapan Hafiz?",
        options: [
          { id: "a", text: "Dia menganjak sekali sahaja; jawapan yang betul ialah `CVLV`", misconception: "mc-f5-1a-caesar-off-by-one" },
          { id: "b", text: "Dia menolak nilai anjakan; jawapan yang betul ialah `DWMW`" },
          { id: "c", text: "Dia tidak memusingkan huruf Z ke A; jawapan yang betul ialah `ASIS`", misconception: "mc-f5-1a-caesar-wrap" },
          { id: "d", text: "Dia tidak membuat kesilapan; `ZSIS` ialah jawapan yang betul", misconception: "mc-f5-1a-caesar-direction" },
        ],
        answer: "b",
        explanation: "Penyulitan bergerak ke kanan (tambah n): B→D, U→W, K→M, U→W. Hafiz bergerak ke kiri, iaitu cara untuk nyahsulit.",
      },
      {
        id: "f5-1.1.4-q20",
        kind: "mcq",
        skill: "analyse",
        prompt: "Ali menyulitkan mesej dengan Kunci P. Siva hanya dapat menyahsulitkan mesej itu dengan Kunci Q yang berlainan. Apakah jenis penyulitan ini?",
        options: [
          { id: "a", text: "Simetri, kerana setiap orang menggunakan satu kunci", misconception: "mc-f5-1a-symmetric-vs-asymmetric" },
          { id: "b", text: "Simetri, kerana mesej asal diperoleh semula", misconception: "mc-f5-1a-symmetric-vs-asymmetric" },
          { id: "c", text: "Tidak simetri, kerana menggunakan pasangan kunci" },
          { id: "d", text: "Tidak simetri, kerana mesej tidak dapat dibuka" },
        ],
        answer: "c",
        explanation: "Bandingkan kunci untuk menyulit dengan kunci untuk menyahsulit. Jika sama, penyulitan itu simetri. Jika berlainan (berpasangan), penyulitan itu tidak simetri.",
      },
      {
        id: "f5-1.1.4-q21",
        kind: "bug",
        skill: "debug",
        prompt: "`KUIZ` disulitkan dengan Caesar Cipher, anjakan n = 3. Tekan langkah yang salah.",
        lines: [
          "K menjadi N",
          "U menjadi X",
          "I menjadi M",
          "Z menjadi C",
        ],
        answer: 2,
        explanation: "Tiga huruf selepas I ialah J, K, L, jadi I menjadi L. Z berpusing semula ke A, B, C. Teks sifer yang betul ialah `NXLC`.",
      },
    ],
  },

  // =========================================================================
  // 5. f5-1.1.5 — Implikasi Sosial Penggodaman dan Cetak Rompak Perisian
  // =========================================================================
  {
    id: "f5-1.1.5",
    code: "1.1.5",
    title: "Implikasi Sosial Penggodaman dan Cetak Rompak Perisian",
    titleMs: "Implikasi Sosial Penggodaman dan Cetak Rompak Perisian",
    game: "group-sort",
    objective:
      "Membezakan konsep penggodaman dengan cetak rompak perisian serta membincangkan lima implikasi sosial dan ekonomi kegiatan tersebut kepada masyarakat dan negara.",
    draw: 8,
    items: [
      {
        id: "f5-1.1.5-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan pernyataan berikut kepada ciri kegiatan Cetak Rompak atau Penggodaman (Hacking).",
        buckets: [
          { id: "cetak-rompak", label: "Cetak Rompak (Pencabulan Hak Cipta)" },
          { id: "penggodaman", label: "Penggodaman (Hacking)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menyalin semula dan mengedar perisian komputer atau video digital tanpa kebenaran pemegang hak cipta",
            bucket: "cetak-rompak",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "c2",
            text: "Menerbitkan semula buku atau karya rakaman orang lain bagi mengaut keuntungan haram",
            bucket: "cetak-rompak",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "c3",
            text: "Memintas komunikasi rangkaian bagi memperoleh data penting pengguna untuk dieksploitasikan",
            bucket: "penggodaman",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "c4",
            text: "Menceroboh pangkalan data sistem e-niaga syarikat untuk mencuri maklumat peribadi pelanggan",
            bucket: "penggodaman",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "c5",
            text: "Kesalahan pencabulan hak eksklusif karya di bawah Akta Hak Cipta 1987 (pindaan 1997)",
            bucket: "cetak-rompak",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          {
            id: "c6",
            text: "Kesalahan akses tanpa kuasa untuk mengubah data komputer di bawah Akta Jenayah Komputer",
            bucket: "penggodaman",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
        ],
        explanation: "Cetak rompak ialah menyalin karya orang lain tanpa izin, maka Akta Hak Cipta terpakai. Penggodaman ialah menceroboh sistem atau data tanpa kuasa, maka Akta Jenayah Komputer terpakai.",
      },
      {
        id: "f5-1.1.5-q02",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Padankan setiap huraian kesan berikut kepada kategori implikasi penggodaman dan cetak rompak yang sepadan.",
        buckets: [
          { id: "pelabur", label: "Hilang Keyakinan Pelabur" },
          { id: "pengangguran", label: "Wujud Pengangguran Industri" },
          { id: "ekonomi", label: "Jejas Kestabilan Ekonomi Negara" },
        ],
        cards: [
          {
            id: "c1",
            text: "Syarikat modal besar luar negara enggan membiayai kos R&D kerana pulangan tidak meyakinkan",
            bucket: "pelabur",
          },
          {
            id: "c2",
            text: "Pelabur asing berasa negara tidak menyediakan perlindungan mencukupi terhadap harta intelek",
            bucket: "pelabur",
          },
          {
            id: "c3",
            text: "Syarikat e-niaga ditutup selepas pelanggan menarik diri kerana data peribadi tidak selamat, lalu pekerjanya hilang kerja",
            bucket: "pengangguran",
          },
          {
            id: "c4",
            text: "Syarikat perisian terpaksa menghentikan operasi akibat kerugian sehingga pekerja kehilangan kerja",
            bucket: "pengangguran",
          },
          {
            id: "c5",
            text: "Kerajaan kehilangan sumber pendapatan daripada hasil kutipan cukai produk sah",
            bucket: "ekonomi",
          },
          {
            id: "c6",
            text: "Masyarakat beralih membeli barangan tiruan/cetak rompak berbanding produk bercukai",
            bucket: "ekonomi",
          },
        ],
        explanation: "Hilang Keyakinan Pelabur: syarikat modal besar luar negara enggan membiayai kos R&D kerana pulangan tidak meyakinkan, dan pelabur asing mendapati harta intelek tidak dilindungi dengan secukupnya. Wujud Pengangguran Industri: syarikat e-niaga yang ditinggalkan pelanggan dan syarikat perisian yang rugi terpaksa menghentikan operasi sehingga pekerja hilang kerja. Jejas Kestabilan Ekonomi Negara: kerajaan kehilangan hasil cukai produk sah apabila masyarakat beralih membeli barangan tiruan atau cetak rompak.",
      },
      {
        id: "f5-1.1.5-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kelaskan kesan berikut sama ada menjejaskan Pengeluar & Industri Kreatif secara langsung atau merupakan Langkah Membanteras Cetak Rompak.",
        buckets: [
          { id: "kesan-industri", label: "Implikasi terhadap Industri Kreatif & Produk Asli" },
          { id: "langkah", label: "Tindakan Memelihara Harta Intelek" },
        ],
        cards: [
          {
            id: "c1",
            text: "Syarikat rakaman lagu, perfileman dan penerbitan buku menanggung kerugian besar",
            bucket: "kesan-industri",
          },
          {
            id: "c2",
            text: "Pengeluaran produk asli semakin berkurang akibat lambakan salinan berkualiti rendah",
            bucket: "kesan-industri",
          },
          {
            id: "c3",
            text: "Menggunakan perisian persembahan asli atau berlesen sah di sekolah dan pejabat",
            bucket: "langkah",
          },
          {
            id: "c4",
            text: "Penguatkuasaan bersama KPDNKK dan SKMM terhadap pengedar salinan haram",
            bucket: "langkah",
          },
        ],
        explanation: "Bezakan akibat dengan tindakan. Kerugian syarikat dan kurangnya produk asli ialah akibat cetak rompak, manakala penggunaan perisian berlesen dan penguatkuasaan ialah usaha untuk mengurangkannya.",
      },
      {
        id: "f5-1.1.5-q04",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Tentukan pihak utama yang menanggung setiap kesan negatif penggodaman dan cetak rompak berikut.",
        buckets: [
          { id: "pengguna", label: "Kesan kepada Pengguna / Pelanggan" },
          { id: "pencipta", label: "Kesan kepada Pencipta / Syarikat Perisian" },
          { id: "negara", label: "Kesan kepada Negara" },
        ],
        cards: [
          {
            id: "c1",
            text: "Data peribadi dan maklumat kewangan dieksploitasi selepas rangkaian dipintas penggodam",
            bucket: "pengguna",
          },
          {
            id: "c2",
            text: "Menerima barangan atau perisian cetak rompak yang rendah kualitinya serta berisiko malware",
            bucket: "pengguna",
          },
          {
            id: "c3",
            text: "Kehilangan royalti dan modal penyelidikan serta pembangunan (R&D) produk baharu",
            bucket: "pencipta",
          },
          {
            id: "c4",
            text: "Terpaksa menutup operasi perniagaan dalam talian apabila pelanggan hilang kepercayaan",
            bucket: "pencipta",
          },
          {
            id: "c5",
            text: "Kemerosotan hasil cukai negara dan pengurangan kemasukan pelaburan asing",
            bucket: "negara",
          },
        ],
        explanation: "Fikirkan siapa yang rugi dahulu. Pengguna kehilangan data atau mendapat barangan yang rendah mutunya, pencipta kehilangan hasil jualan dan pelanggan, manakala negara kehilangan cukai dan pelaburan.",
      },
      {
        id: "f5-1.1.5-q05",
        kind: "sort",
        skill: "apply",
        prompt:
          "Asingkan amalan penggunaan perisian berikut kepada Penggunaan Sah atau Kegiatan Cetak Rompak.",
        buckets: [
          { id: "sah", label: "Penggunaan Perisian Sah" },
          { id: "rompak", label: "Kegiatan Cetak Rompak" },
        ],
        cards: [
          {
            id: "c1",
            text: "Membeli langganan rasmi perisian persembahan mengikut bilangan komputer yang digunakan",
            bucket: "sah",
          },
          {
            id: "c2",
            text: "Menggunakan aplikasi dalam talian rasmi seperti Google Slides dengan akaun sah",
            bucket: "sah",
          },
          {
            id: "c3",
            text: "Memuat turun perisian berbayar yang telah dipintas kunci lesennya (cracked software)",
            bucket: "rompak",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "c4",
            text: "Menjual cakera optik berisi koleksi filem dan perisian komersial tanpa izin pemilik hak cipta",
            bucket: "rompak",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
        ],
        explanation: "Penggunaan sah bermaksud ada kebenaran, sama ada melalui lesen yang dibeli atau akaun rasmi. Perisian yang dipintas kuncinya dan salinan yang dijual tanpa izin tetap melanggar hak cipta, walaupun perisian itu berfungsi.",
      },
      {
        id: "f5-1.1.5-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah takrifan cetak rompak (pencabulan hak cipta) menurut buku teks Sains Komputer Tingkatan 5?",
        options: [
          {
            id: "a",
            text: "Perbuatan memintas komunikasi rangkaian Wi-Fi awam menggunakan antena khas bagi mencuri data dan kata laluan pengguna",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
          {
            id: "b",
            text: "Menyalin, menerbitkan atau menggunakan bahan bercetak atau digital tanpa kebenaran pemegang hak cipta",
          },
          {
            id: "c",
            text: "Proses menukarkan teks biasa kepada teks sifer menggunakan kunci simetri",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "d",
            text: "Penggunaan perisian sumber terbuka secara percuma mengikut lesen awam yang ditetapkan penciptanya",
          },
        ],
        answer: "b",
        explanation:
          "Cetak rompak ialah penyalinan semula, penerbitan atau penggunaan bahan bercetak mahupun rakaman digital (video, perisian) tanpa kebenaran pemegang hak cipta bagi harta intelek tersebut.",
      },
      {
        id: "f5-1.1.5-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kegiatan cetak rompak dan penggodaman yang berleluasa menyebabkan pelabur asing hilang keyakinan untuk melabur di sesebuah negara?",
        options: [
          {
            id: "a",
            text: "Kerana kos R&D yang tinggi tidak menjamin pulangan apabila harta intelek dan data tidak terlindung",
          },
          {
            id: "b",
            text: "Kerana negara yang mempunyai kegiatan cetak rompak tidak mempunyai sebarang rangkaian Internet",
          },
          {
            id: "c",
            text: "Kerana pelabur asing diwajibkan menulis semua perisian dalam bahasa mesin perduaan sebelum dibenarkan berniaga",
          },
          {
            id: "d",
            text: "Kerana cetak rompak meningkatkan kutipan cukai kerajaan secara mendadak",
          },
        ],
        answer: "a",
        explanation:
          "Penghasilan produk berkualiti memerlukan pelaburan R&D yang tinggi. Pelabur enggan melabur jika perlindungan harta intelek dan keselamatan data diragui sehingga menjejaskan pulangan.",
      },
      {
        id: "f5-1.1.5-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Bagaimanakah pencerobohan penggodam terhadap sistem keselamatan data syarikat e-niaga boleh menyumbang kepada peningkatan kadar pengangguran?",
        options: [
          {
            id: "a",
            text: "Penggodam secara automatik menggantikan semua pekerja syarikat dengan robot perindustrian",
          },
          {
            id: "b",
            text: "Pelanggan menarik diri, syarikat rugi besar dan terpaksa menutup operasi lalu pekerja diberhentikan",
          },
          {
            id: "c",
            text: "Kerajaan mengharamkan semua bentuk perniagaan dalam talian selama-lamanya selepas satu insiden penggodaman",
          },
          {
            id: "d",
            text: "Pekerja berhenti kerja secara sukarela kerana harga cakera keras meningkat",
          },
        ],
        answer: "b",
        explanation:
          "Apabila keselamatan data peribadi gagal diurus, pelanggan hilang kepercayaan dan menarik diri. Syarikat yang rugi terpaksa menutup operasi, sekali gus meningkatkan pengangguran.",
      },
      {
        id: "f5-1.1.5-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah pembelian barangan dan perisian cetak rompak oleh masyarakat menjejaskan kestabilan ekonomi negara secara langsung?",
        options: [
          {
            id: "a",
            text: "Negara mengalami kerugian daripada hasil kutipan cukai yang merupakan salah satu sumber pendapatan negara",
          },
          {
            id: "b",
            text: "Nilai kelajuan pemproses komputer di seluruh negara akan menurun",
          },
          {
            id: "c",
            text: "Penggunaan elektrik negara meningkat dua kali ganda bagi setiap perisian cetak rompak",
          },
          {
            id: "d",
            text: "Semua bank tempatan tidak lagi dibenarkan menggunakan penyulitan tidak simetri",
          },
        ],
        answer: "a",
        explanation:
          "Urus niaga barangan cetak rompak berlaku di luar saluran sah tanpa pembayaran cukai, menyebabkan negara kehilangan hasil cukai yang penting untuk ekonomi.",
      },
      {
        id: "f5-1.1.5-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara yang berikut, yang manakah BUKAN implikasi aktiviti penggodaman dan cetak rompak seperti dalam Rajah 1.1.6?",
        options: [
          { id: "a", text: "Mengancam industri kreatif dan perisian negara" },
          { id: "b", text: "Pengeluaran produk asli berkurang" },
          { id: "c", text: "Meningkatkan pelaburan penyelidikan dan pembangunan (R&D) asing" },
          { id: "d", text: "Wujud pengangguran dalam industri kreatif dan perisian" },
        ],
        answer: "c",
        explanation:
          "Lima implikasi dalam Rajah 1.1.6 ialah mengancam industri kreatif/perisian, pengeluaran produk asli berkurang, hilang keyakinan pelabur, wujud pengangguran dan menjejaskan kestabilan ekonomi negara.",
      },
      {
        id: "f5-1.1.5-q11",
        kind: "sort",
        skill: "understand",
        prompt: "Kelaskan setiap berita kepada implikasi cetak rompak yang betul.",
        buckets: [
          { id: "b1", label: "Mengancam industri kreatif" },
          { id: "b2", label: "Produk asli berkurang" },
          { id: "b3", label: "Ekonomi negara terjejas" },
        ],
        cards: [
          { id: "c1", text: "Pengusaha filem dan lagu rugi kerana karya mereka disalin", bucket: "b1" },
          { id: "c2", text: "Penerbit buku tidak mendapat hasil daripada karya asli mereka", bucket: "b1" },
          { id: "c3", text: "Barangan tiruan berkualiti rendah menjejaskan jualan, lalu kilang mengeluarkan kurang barangan tulen", bucket: "b2" },
          { id: "c4", text: "Syarikat menghentikan pengeluaran perisian tulennya kerana salinan murah menguasai pasaran", bucket: "b2" },
          { id: "c5", text: "Kutipan cukai jatuh kerana orang ramai membeli barangan cetak rompak", bucket: "b3" },
          { id: "c6", text: "Negara kehilangan salah satu sumber pendapatannya", bucket: "b3" },
        ],
        explanation: "Tanya siapa yang terkesan: pemilik karya (industri kreatif), pengeluaran barangan tulen (produk asli), atau pendapatan negara melalui cukai (ekonomi).",
      },
      {
        id: "f5-1.1.5-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Data pelanggan sebuah syarikat e-niaga dicuri oleh penggodam. Apakah turutan kesan yang betul sehingga berlakunya pengangguran?",
        options: [
          { id: "a", text: "Kepercayaan hilang → pelanggan menarik diri → syarikat rugi → operasi dihentikan" },
          { id: "b", text: "Operasi dihentikan → syarikat rugi → pelanggan menarik diri → kepercayaan hilang" },
          { id: "c", text: "Pelanggan menarik diri → operasi dihentikan → kepercayaan hilang → syarikat rugi" },
          { id: "d", text: "Syarikat rugi → kepercayaan hilang → operasi dihentikan → pelanggan menarik diri" },
        ],
        answer: "a",
        explanation: "Pelanggan pergi kerana tidak lagi percaya bahawa data mereka selamat. Tanpa pelanggan, syarikat rugi, menutup operasi dan pekerjanya hilang kerja.",
      },
      {
        id: "f5-1.1.5-q13",
        kind: "sort",
        skill: "apply",
        prompt: "Takrif cetak rompak mempunyai dua syarat: tanpa kebenaran pemegang hak cipta dan bermatlamat mengaut keuntungan. Kelaskan setiap situasi.",
        buckets: [
          { id: "b1", label: "Cetak rompak" },
          { id: "b2", label: "Bukan cetak rompak" },
        ],
        cards: [
          { id: "c1", text: "Menjual salinan video konsert tanpa kebenaran pemiliknya", bucket: "b1" },
          { id: "c2", text: "Menerbitkan semula novel orang lain untuk dijual tanpa izin", bucket: "b1" },
          { id: "c3", text: "Mengenakan bayaran untuk memasang salinan perisian haram", bucket: "b1" },
          { id: "c4", text: "Mencetak semula buku selepas penerbitnya memberikan kebenaran", bucket: "b2" },
          { id: "c5", text: "Menjual lagu ciptaan dan rakaman sendiri", bucket: "b2" },
          { id: "c6", text: "Mengupah juruteknik untuk memindahkan perisian yang dibeli secara sah ke komputer baharu mengikut lesennya", bucket: "b2", misconception: "mc-f5-1a-piracy-vs-hacking" },
        ],
        explanation: "Semak kebenaran dahulu. Karya yang disalin tanpa kebenaran pemegang hak cipta untuk mendapat untung ialah cetak rompak; karya sendiri atau karya yang mendapat izin bukan.",
      },
      {
        id: "f5-1.1.5-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah barangan cetak rompak yang berkualiti rendah menjadi masalah kepada pengeluar barangan asli?",
        options: [
          { id: "a", text: "Pengeluar asli diwajibkan membeli semua barangan cetak rompak di pasaran" },
          { id: "b", text: "Kualiti barangan asli meningkat sehingga harganya menjadi terlalu murah" },
          { id: "c", text: "Pengeluar asli perlu menukar barangan mereka kepada teks sifer" },
          { id: "d", text: "Barangan asli turut terkesan, lalu pengeluarannya berkurang" },
        ],
        answer: "d",
        explanation: "Barangan tiruan bersaing dengan barangan tulen di pasaran yang sama. Apabila barangan tulen terjejas, pengeluarannya turut merosot.",
      },
      {
        id: "f5-1.1.5-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Kegiatan cetak rompak dan penggodaman ialah kesalahan di bawah undang-undang Malaysia. Dua akta manakah yang digunakan bagi kedua-dua kesalahan ini?",
        options: [
          { id: "a", text: "Akta Teleperubatan dan Akta Tandatangan Digital", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "b", text: "Akta Hak Cipta dan Akta Jenayah Komputer" },
          { id: "c", text: "Akta Perdagangan Elektronik dan Akta Hak Cipta", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "d", text: "Akta Jenayah Komputer dan Akta Aktiviti Kerajaan Elektronik", misconception: "mc-f5-1a-malaysia-cyberlaw" },
        ],
        answer: "b",
        explanation: "Cetak rompak melanggar hak cipta, jadi Akta Hak Cipta digunakan. Penggodaman ialah penyalahgunaan komputer, jadi Akta Jenayah Komputer digunakan.",
      },
      {
        id: "f5-1.1.5-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Negara M gagal membanteras cetak rompak dan penggodaman. Sebuah syarikat besar mahu membiayai penyelidikan dan pembangunan (R&D) di sana. Apakah keputusan yang paling munasabah bagi syarikat itu?",
        options: [
          { id: "a", text: "Tidak melabur, kerana kosnya tinggi tetapi pulangannya tidak meyakinkan" },
          { id: "b", text: "Melabur, kerana cetak rompak akan memperkenalkan produknya secara percuma kepada ramai" },
          { id: "c", text: "Tidak melabur, kerana R&D tidak diperlukan untuk menghasilkan produk berkualiti" },
          { id: "d", text: "Melabur, kerana harta intelek yang dicuri boleh dituntut semula melalui cukai" },
        ],
        answer: "a",
        explanation: "R&D memerlukan modal besar. Jika hasilnya mudah disalin atau dicuri, pelabur tidak yakin wang mereka akan kembali, lalu mereka tidak melabur.",
      },
      {
        id: "f5-1.1.5-q17",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap pihak dengan kesan penggodaman atau cetak rompak kepadanya.",
        pairs: [
          { id: "p1", left: "Kerajaan", right: "Kutipan cukai berkurang" },
          { id: "p2", left: "Syarikat e-dagang yang digodam", right: "Kehilangan kepercayaan pelanggan" },
          { id: "p3", left: "Pelabur", right: "Tidak yakin untuk melabur dalam negara itu" },
          { id: "p4", left: "Pengeluar barangan asli", right: "Jualan barangan asli berkurang" },
        ],
        explanation: "Kegiatan ini tidak hanya merugikan satu syarikat. Negara, pelabur dan pelanggan turut terkesan.",
      },
    ],
  },

  // =========================================================================
  // 6. f5-1.1.6 — Undang-undang Siber antara Negara
  // =========================================================================
  {
    id: "f5-1.1.6",
    code: "1.1.6",
    title: "Undang-undang Siber antara Negara",
    titleMs: "Undang-undang Siber antara Negara",
    game: "match-up",
    objective:
      "Mengkaji akta-akta undang-undang siber di Malaysia (1997–2010), peranan agensi penguatkuasaan serta membandingkan dasar undang-undang siber antara Amerika Syarikat, China, Arab Saudi dan Malaysia.",
    draw: 8,
    items: [
      {
        id: "f5-1.1.6-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap akta undang-undang siber di Malaysia dengan tahun penggubalan atau pindaannya mengikut Rajah 1.1.7.",
        pairs: [
          {
            id: "p1",
            left: "Akta Jenayah Komputer & Akta Tandatangan Digital",
            right: "1997",
          },
          {
            id: "p2",
            left: "Akta Komunikasi dan Multimedia",
            right: "1998",
          },
          {
            id: "p3",
            left: "Akta Cakera Optik",
            right: "2000",
          },
          {
            id: "p4",
            left: "Akta Perdagangan Elektronik",
            right: "2006",
          },
          {
            id: "p5",
            left: "Akta Perlindungan Data Peribadi",
            right: "2010",
          },
        ],
        explanation: "Akta Jenayah Komputer & Akta Tandatangan Digital merujuk kepada 1997; Akta Komunikasi dan Multimedia merujuk kepada 1998; Akta Cakera Optik merujuk kepada 2000.",
      },
      {
        id: "f5-1.1.6-q18",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap negara dengan undang-undang siber atau badan penguat kuasanya.",
        pairs: [
          { id: "p1", left: "Amerika Syarikat", right: "Department of Justice" },
          { id: "p2", left: "China", right: "Public Security Bureau (PSB)" },
          { id: "p3", left: "Arab Saudi", right: "Anti-Cyber Crime Law by Royal Decree No. M/17" },
          { id: "p4", left: "Malaysia", right: "Akta Jenayah Komputer 1997" },
        ],
        explanation: "Setiap negara mempunyai undang-undang siber dan badan penguat kuasa sendiri. Di Malaysia, Akta Jenayah Komputer 1997 digunakan.",
      },
      {
        id: "f5-1.1.6-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan negara atau inisiatif berikut dengan dasar kawalan terhadap penggunaan Internet dan media sosial.",
        pairs: [
          {
            id: "p1",
            left: "China",
            right: "Menyekat capaian media sosial seperti Facebook menerusi The Great Firewall of China",
          },
          {
            id: "p2",
            left: "Malaysia",
            right: "Tiada sekatan terhadap media sosial, namun tiada kebebasan bersuara secara mutlak",
          },
          {
            id: "p3",
            left: "Amerika Syarikat",
            right: "Tiada sekatan media sosial dan membenarkan perjudian dalam talian yang sah",
          },
          {
            id: "p4",
            left: "Perkara ke-7 Bill of Guarantees (BoG) MSC Malaysia",
            right: "Menjamin tiada penapisan Internet (no censorship of the Internet)",
          },
        ],
        explanation: "Tahap kawalan berbeza mengikut negara: China menyekat media sosial tertentu, manakala Malaysia dan Amerika Syarikat tidak. Walaupun Malaysia menjamin tiada penapisan Internet, pengguna masih tertakluk kepada undang-undang tentang apa yang ditulis.",
      },
      {
        id: "f5-1.1.6-q04",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan agensi atau peruntukan undang-undang di Malaysia berikut dengan peranan khususnya.",
        pairs: [
          {
            id: "p1",
            left: "Seksyen 9 Akta Jenayah Komputer 1997",
            right: "Terpakai walaupun jenayah dilakukan dari luar Malaysia selagi komputer/data berada di Malaysia",
          },
          {
            id: "p2",
            left: "Cyber999 (di bawah CyberSecurity Malaysia)",
            right: "Mengurus aduan kecurian identiti, penipuan dan gangguan dalam talian",
          },
          {
            id: "p3",
            left: "Akta Hak Cipta (pindaan 1997)",
            right: "Memperluas hak eksklusif pencipta mengikut WIPO Copyright Treaty 1996",
          },
          {
            id: "p4",
            left: "Polis Diraja Malaysia (PDRM)",
            right: "Menjalankan penguatkuasaan bersama melalui bahagian forensik digital",
          },
        ],
        explanation: "Akta menetapkan kesalahan, manakala agensi bertindak ke atasnya. Cyber999 menerima aduan orang awam dan PDRM menyiasat serta menguatkuasakan undang-undang. Seksyen 9 penting kerana jenayah siber boleh dilakukan dari luar negara.",
      },
      {
        id: "f5-1.1.6-q05",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan kes kesalahan siber di Malaysia berikut dengan akta siber yang paling berkaitan.",
        pairs: [
          {
            id: "p1",
            left: "Mengakses sistem pelayan bank secara tidak sah dan mengubah data akaun",
            right: "Akta Jenayah Komputer 1997",
          },
          {
            id: "p2",
            left: "Memasang perisian berlesen pada jumlah komputer yang melebihi syarat lesen",
            right: "Akta Hak Cipta 1987 (pindaan 1997)",
          },
          {
            id: "p3",
            left: "Menjual data peribadi pelanggan syarikat telekomunikasi tanpa persetujuan mereka",
            right: "Akta Perlindungan Data Peribadi 2010",
          },
          {
            id: "p4",
            left: "Mengilang dan mengedar cakera DVD cetak rompak secara komersial",
            right: "Akta Cakera Optik 2000",
          },
        ],
        explanation: "Mengakses sistem pelayan bank secara tidak sah dan mengubah data akaun merujuk kepada akta Jenayah Komputer 1997; Memasang perisian berlesen pada jumlah komputer yang melebihi syarat lesen merujuk kepada akta Hak Cipta 1987 (pindaan 1997); Menjual data peribadi pelanggan syarikat telekomunikasi tanpa persetujuan mereka merujuk kepada akta Perlindungan Data Peribadi 2010.",
      },
      {
        id: "f5-1.1.6-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah yang dinyatakan oleh Perkara Ketujuh Bill of Guarantees (BoG) di bawah inisiatif MSC Malaysia?",
        options: [
          {
            id: "a",
            text: "Menyekat semua laman media sosial asing seperti pendekatan The Great Firewall",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "b",
            text: "Tiada penapisan Internet, namun penggunaan Internet tetap dikawal selia di bawah undang-undang negara",
          },
          {
            id: "c",
            text: "Memberikan kebebasan mutlak kepada pengguna untuk menyebarkan fitnah, kelucahan dan perjudian dalam talian",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "d",
            text: "Mewajibkan semua rakyat Malaysia mendaftar tandatangan digital sebelum melayari web",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
        ],
        answer: "b",
        explanation:
          "Perkara ke-7 BoG MSC Malaysia menjamin tiada penapisan Internet, tetapi kerajaan melalui SKMM dan CyberSecurity Malaysia tetap mengawal selia salah laku demi keselamatan pengguna dan negara.",
      },
      {
        id: "f5-1.1.6-q07",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Berdasarkan Jadual 1.1.2, apakah persamaan ketara antara undang-undang siber di Malaysia dengan China dan Arab Saudi yang membezakannya daripada Amerika Syarikat?",
        options: [
          {
            id: "a",
            text: "Malaysia, China dan Arab Saudi semuanya menyekat capaian kepada Facebook sepenuhnya",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "b",
            text: "Kelucahan dan perjudian dalam talian dilarang, dan tiada kebebasan bersuara secara mutlak",
          },
          {
            id: "c",
            text: "Ketiga-tiga negara tersebut menguatkuasakan Akta Jenayah Komputer 1986 di bawah Department of Justice",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "d",
            text: "Malaysia, China dan Arab Saudi membenarkan semua bentuk pornografi dewasa dan perjudian Internet",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
        ],
        answer: "b",
        explanation:
          "Berbeza dengan Malaysia yang tidak menyekat media sosial (China dan Arab Saudi menyekatnya), ketiga-tiga negara berkongsi dasar tiada kebebasan bersuara mutlak serta melarang kelucahan dan perjudian.",
      },
      {
        id: "f5-1.1.6-q08",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Seorang penggodam yang berada di luar negara menceroboh pelayan komputer sebuah syarikat yang terletak di Kuala Lumpur. Bagaimanakah kedudukan kes ini menurut Seksyen 9 Akta Jenayah Komputer 1997?",
        options: [
          {
            id: "a",
            text: "Penggodam tidak boleh didakwa kerana dia berada di luar sempadan fizikal Malaysia semasa jenayah dilakukan",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          {
            id: "b",
            text: "Akta tetap terpakai kerana komputer yang diceroboh berada di Malaysia, walaupun pelaku di luar negara",
          },
          {
            id: "c",
            text: "Kes tersebut hanya boleh dibicarakan di bawah Akta Teleperubatan 1997",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          {
            id: "d",
            text: "SKMM akan menutup rangkaian Internet seluruh Malaysia selama sebulan",
          },
        ],
        answer: "b",
        explanation:
          "Seksyen 9 Akta Jenayah Komputer 1997 terpakai kepada jenayah yang dilakukan dari luar Malaysia selagi komputer/data berada di Malaysia; pendakwaan pelaku luar negara dibantu kerjasama ekstradisi antarabangsa.",
      },
      {
        id: "f5-1.1.6-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Pada tahun 2007, apakah akta undang-undang siber yang diperkenalkan di Malaysia menurut garis masa Rajah 1.1.7?",
        options: [
          {
            id: "a",
            text: "Akta Teleperubatan",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          { id: "b", text: "Akta Aktiviti Kerajaan Elektronik" },
          {
            id: "c",
            text: "Akta Cakera Optik",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
          {
            id: "d",
            text: "Akta Komunikasi dan Multimedia",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
        ],
        answer: "b",
        explanation:
          "Garis masa Rajah 1.1.7 menunjukkan Akta Aktiviti Kerajaan Elektronik digubal pada tahun 2007 (antara Akta Perdagangan Elektronik 2006 dan Akta Perlindungan Data Peribadi 2010).",
      },
      {
        id: "f5-1.1.6-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah kerjasama antarabangsa seperti antara Amerika Syarikat dengan Kesatuan Eropah atau agensi antara negara amat penting dalam menangani jenayah siber?",
        options: [
          {
            id: "a",
            text: "Kerana jenayah komputer merentas sempadan dan tiada negara mampu mengekangnya secara bersendirian",
          },
          {
            id: "b",
            text: "Kerana semua negara di dunia wajib mempunyai perlembagaan politik dan undang-undang jenayah yang seratus peratus sama",
          },
          {
            id: "c",
            text: "Kerana perisian komputer hanya boleh dikompil jika mendapat kelulusan lima buah negara",
          },
          {
            id: "d",
            text: "Kerana bahasa mesin perduaan berbeza mengikut benua",
          },
        ],
        answer: "a",
        explanation:
          "Sifat Internet yang merentas sempadan menyebabkan tiada organisasi atau negara mampu mempertahankan diri secara bersendirian tanpa perkongsian maklumat dan undang-undang bersama.",
      },
      {
        id: "f5-1.1.6-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **undang-undang siber**?",
        options: [
          { id: "a", text: "Panduan Institut Etika Komputer untuk pengguna yang lebih bermoral" },
          { id: "b", text: "Perjanjian syarikat perisian untuk menetapkan harga lesen yang sama di semua negara" },
          { id: "c", text: "Peraturan pihak berkuasa negara untuk menghukum pesalah dalam talian" },
          { id: "d", text: "Kaedah menyulitkan data supaya maklumat pengguna dalam talian tidak dapat dibaca" },
        ],
        answer: "c",
        explanation: "Undang-undang siber ditetapkan oleh pihak berkuasa dan pelanggarnya boleh dihukum. Panduan etika pula hanya membimbing tingkah laku.",
      },
      {
        id: "f5-1.1.6-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Jenayah siber yang sama dihukum dengan cara yang berbeza di Negara P dan Negara Q. Apakah sebabnya?",
        options: [
          { id: "a", text: "Hukuman bergantung pada jenama komputer yang digunakan oleh penjenayah" },
          { id: "b", text: "Hukuman ditentukan oleh syarikat yang menyediakan perkhidmatan Internet" },
          { id: "c", text: "Hukuman ditentukan oleh bilangan pengguna media sosial di negara itu" },
          { id: "d", text: "Hukuman bergantung pada polisi pemerintahan setiap negara" },
        ],
        answer: "d",
        explanation: "Setiap negara menggubal dan menguatkuasakan undang-undangnya sendiri. Oleh itu, hukuman dan cara penguatkuasaan mengikut polisi pemerintahan negara tersebut.",
      },
      {
        id: "f5-1.1.6-q13",
        kind: "mcq",
        skill: "analyse",
        prompt: "Di negara-negara Islam, judi dan pornografi dalam talian ialah jenayah, tetapi di kebanyakan negara lain tidak. Apakah kesimpulan yang boleh dibuat?",
        options: [
          { id: "a", text: "Takrifan jenayah siber berbeza dari satu negara ke negara lain" },
          { id: "b", text: "Semua negara menggunakan satu takrifan jenayah siber yang sama", misconception: "mc-f5-1a-country-cyberlaw" },
          { id: "c", text: "Hanya negara-negara Islam yang mempunyai undang-undang jenayah siber", misconception: "mc-f5-1a-country-cyberlaw" },
          { id: "d", text: "Jenayah siber tidak wujud di negara yang membenarkan perjudian", misconception: "mc-f5-1a-country-cyberlaw" },
        ],
        answer: "a",
        explanation: "Perkara yang dianggap jenayah di satu negara mungkin sah di negara lain. Sebab itulah takrifan jenayah siber perlu dilihat mengikut negara.",
      },
      {
        id: "f5-1.1.6-q14",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap istilah dengan maksudnya.",
        pairs: [
          { id: "p1", left: "Undang-undang siber", right: "Peraturan pihak berkuasa untuk menghukum pesalah dalam talian" },
          { id: "p2", left: "Hak cipta", right: "Perlindungan karya kreatif bagi tempoh masa tertentu" },
          { id: "p3", left: "Perkara ketujuh Bill of Guarantees", right: "Jaminan bahawa tiada penapisan Internet", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "p4", left: "Cyber999", right: "Agensi yang mengurus aduan kecurian identiti dan penipuan dalam talian" },
        ],
        explanation: "Perhatikan fungsi setiap satu: undang-undang menghukum, hak cipta melindungi karya, Bill of Guarantees memberikan jaminan, dan Cyber999 menerima aduan.",
      },
      {
        id: "f5-1.1.6-q15",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap pihak dengan usahanya menangani jenayah siber.",
        pairs: [
          { id: "p1", left: "Amerika Syarikat", right: "Mengadakan kempen kesedaran dan laman web aduan bersama agensi swasta" },
          { id: "p2", left: "Kesatuan Eropah", right: "Menggariskan undang-undang bersama bagi negara-negara ahlinya" },
          { id: "p3", left: "Polis Diraja Malaysia (PDRM)", right: "Membantu penguatkuasaan melalui bahagian forensik digital" },
          { id: "p4", left: "CyberSecurity Malaysia", right: "Memulakan penerbitan buku kisah benar kes Cyber999 bersama Karangkraf" },
        ],
        explanation: "Tiada satu pihak yang dapat menangani jenayah siber bersendirian. Setiap pihak bekerjasama dengan cara tersendiri: kempen, undang-undang bersama, penguatkuasaan dan pendidikan orang ramai.",
      },
      {
        id: "f5-1.1.6-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Seorang penggodam yang tinggal di Negara R menyerang komputer di Malaysia. Malaysia mahu dia diekstradisi. Apakah yang diperlukan?",
        options: [
          { id: "a", text: "Kebenaran daripada pemilik komputer yang diserang" },
          { id: "b", text: "Kerjasama pada peringkat antarabangsa" },
          { id: "c", text: "Penapisan Internet di seluruh Malaysia" },
          { id: "d", text: "Pindaan kepada Akta Hak Cipta di Malaysia", misconception: "mc-f5-1a-malaysia-cyberlaw" },
        ],
        answer: "b",
        explanation: "Penggodam itu berada dalam bidang kuasa Negara R. Dia hanya boleh diserahkan kepada Malaysia jika negara-negara tersebut bekerjasama.",
      },
      {
        id: "f5-1.1.6-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Mengapakah Malaysia boleh merujuk pengalaman Australia, Amerika Syarikat dan United Kingdom semasa menggubal undang-undang siber?",
        options: [
          { id: "a", text: "Negara membangun tidak dibenarkan menggubal undang-undang sibernya sendiri" },
          { id: "b", text: "Undang-undang ketiga-tiga negara itu terpakai secara automatik kepada semua rakyat Malaysia", misconception: "mc-f5-1a-country-cyberlaw" },
          { id: "c", text: "Negara maju itu lebih berpengalaman mendakwa kes jenayah siber yang kompleks" },
          { id: "d", text: "Jenayah siber hanya berlaku di negara maju dan belum berlaku di Malaysia" },
        ],
        answer: "c",
        explanation: "Kes jenayah siber semakin kompleks. Dengan menganalisis undang-undang negara yang lebih maju, negara membangun dapat memperbaik cara pendakwaannya.",
      },
      {
        id: "f5-1.1.6-q19",
        kind: "multi",
        skill: "understand",
        prompt: "Pilih SEMUA perbuatan yang menjadi kesalahan di bawah **Akta Jenayah Komputer 1997** di Malaysia.",
        options: [
          { id: "a", text: "Mengubah data dalam komputer sendiri" },
          { id: "b", text: "Membuat salinan sandaran fail sendiri" },
          { id: "c", text: "Mencapai data dalam komputer orang lain tanpa kebenaran" },
          { id: "d", text: "Mengubah data dalam komputer orang lain tanpa kebenaran" },
        ],
        answer: ["c", "d"],
        explanation: "Akta ini melarang capaian tidak sah dan pengubahsuaian program atau data tanpa kebenaran. Menggunakan data sendiri bukan kesalahan.",
      },
    ],
  },

  // =========================================================================
  // 7. f5-1.1.7 — Kerjaya dalam Bidang Pengkomputeran Masa Hadapan
  // =========================================================================
  {
    id: "f5-1.1.7",
    code: "1.1.7",
    title: "Kerjaya dalam Bidang Pengkomputeran Masa Hadapan",
    titleMs: "Kerjaya dalam Bidang Pengkomputeran Masa Hadapan",
    game: "match-up",
    objective:
      "Memadankan peranan, kemahiran dan jawatan kerjaya dengan empat bidang utama pengkomputeran serta mengenal pasti tiga elemen mutakhir yang memacu kerjaya baharu.",
    draw: 8,
    items: [
      {
        id: "f5-1.1.7-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap empat bidang utama pengkomputeran dengan contoh kerjayanya mengikut Jadual 1.1.3.",
        pairs: [
          {
            id: "p1",
            left: "Sistem rangkaian dan keselamatan rangkaian",
            right: "Juruanalisis keselamatan maklumat",
          },
          {
            id: "p2",
            left: "Sokongan maklumat dan perkhidmatan",
            right: "Pentadbir pangkalan data dan juruanalisis data raya (big data)",
          },
          {
            id: "p3",
            left: "Pengaturcaraan dan pembangunan perisian",
            right: "Jurutera sistem komputer, pembangun perisian dan pengatur cara komputer",
          },
          {
            id: "p4",
            left: "Web dan komunikasi digital",
            right: "Pembangun laman web, pakar media digital dan pereka grafik multimedia",
          },
        ],
        explanation: "Sistem rangkaian dan keselamatan rangkaian merujuk kepada juruanalisis keselamatan maklumat; Sokongan maklumat dan perkhidmatan merujuk kepada pentadbir pangkalan data dan juruanalisis data raya (big data); Pengaturcaraan dan pembangunan perisian merujuk kepada jurutera sistem komputer, pembangun perisian dan pengatur cara komputer.",
      },
      {
        id: "f5-1.1.7-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap bidang utama pengkomputeran dengan set kemahiran teknikal yang diperlukan.",
        pairs: [
          {
            id: "p1",
            left: "Sistem rangkaian dan keselamatan rangkaian",
            right: "Kepakaran penyulitan, pentadbiran firewall dan protokol rangkaian",
          },
          {
            id: "p2",
            left: "Sokongan maklumat dan perkhidmatan",
            right: "Perisian aplikasi perniagaan yang melibatkan pengurusan pangkalan data",
          },
          {
            id: "p3",
            left: "Pengaturcaraan dan pembangunan perisian",
            right: "Bahasa Java, C#, C++, .Net, SharePoint dan Python",
          },
          {
            id: "p4",
            left: "Web dan komunikasi digital",
            right: "JavaScript, HTML, AJAX, PHP serta perisian multimedia seperti Adobe Photoshop",
          },
        ],
        explanation: "Sistem rangkaian dan keselamatan rangkaian merujuk kepada kepakaran penyulitan, pentadbiran firewall dan protokol rangkaian; Sokongan maklumat dan perkhidmatan merujuk kepada perisian aplikasi perniagaan yang melibatkan pengurusan pangkalan data; Pengaturcaraan dan pembangunan perisian merujuk kepada bahasa Java, C#, C++, .Net, SharePoint dan Python.",
      },
      {
        id: "f5-1.1.7-q03",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan tiga elemen mutakhir industri pengkomputeran dan organisasi berkaitan dengan huraiannya.",
        pairs: [
          {
            id: "p1",
            left: "Elemen Mudah Alih",
            right: "Penghasilan aplikasi dan kandungan mudah alih (mobile apps) bagi peranti selain komputer",
          },
          {
            id: "p2",
            left: "Elemen Keselamatan Data",
            right: "Didorong pengkomputeran awan dan pemayaan (virtualization) yang memerlukan pakar firewall serta sijil",
          },
          {
            id: "p3",
            left: "Elemen Data Raya & Kecerdasan Perniagaan",
            right: "Menterjemah serta menganalisis kuantiti data mentah yang besar kepada maklumat strategik",
          },
          {
            id: "p4",
            left: "PIKOM",
            right: "Persatuan Industri Komputer dan Multimedia Malaysia (The National ICT Association of Malaysia)",
          },
        ],
        explanation: "Tiga elemen ini datang daripada tiga keperluan: aplikasi untuk peranti mudah alih, perlindungan data di awan, dan keupayaan memahami data yang sangat banyak. PIKOM pula bukan elemen, tetapi persatuan yang mewakili industri ini.",
      },
      {
        id: "f5-1.1.7-q04",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan deskripsi tugas harian berikut dengan jawatan kerjaya pengkomputeran yang paling tepat.",
        pairs: [
          {
            id: "p1",
            left: "Menjalankan penilaian risiko, audit keselamatan dan membangunkan dasar menangani pencerobohan data",
            right: "Juruanalisis keselamatan maklumat",
          },
          {
            id: "p2",
            left: "Menyelenggara sistem maklumat perniagaan serta mencadangkan perkakasan bagi mencapai objektif syarikat",
            right: "Pentadbir sistem komputer / juruanalisis sokongan komputer",
          },
          {
            id: "p3",
            left: "Merancang, mereka bentuk, menulis kod dan mengemas kini perisian sistem",
            right: "Pembangun perisian / pengatur cara komputer",
          },
          {
            id: "p4",
            left: "Menghasilkan media interaktif, aplikasi berasaskan web serta grafik digital",
            right: "Pembangun perisian multimedia / pembangun laman web",
          },
        ],
        explanation: "Menjalankan penilaian risiko, audit keselamatan dan membangunkan dasar menangani pencerobohan data merujuk kepada juruanalisis keselamatan maklumat; Menyelenggara sistem maklumat perniagaan serta mencadangkan perkakasan bagi mencapai objektif syarikat merujuk kepada pentadbir sistem komputer / juruanalisis sokongan komputer; Merancang, mereka bentuk, menulis kod dan mengemas kini perisian sistem merujuk kepada pembangun perisian / pengatur cara komputer.",
      },
      {
        id: "f5-1.1.7-q17",
        kind: "sort",
        skill: "apply",
        prompt: "Asingkan setiap kerja mengikut bidang kerjaya yang sesuai.",
        buckets: [
          { id: "b1", label: "Keselamatan data" },
          { id: "b2", label: "Data raya dan analitik" },
          { id: "b3", label: "Kandungan mudah alih" },
        ],
        cards: [
          { id: "c1", text: "Mengurus firewall dan anti-malware syarikat", bucket: "b1" },
          { id: "c2", text: "Menyulitkan maklumat sulit pelanggan", bucket: "b1" },
          { id: "c3", text: "Menganalisis jualan setahun untuk membantu pengurus membuat keputusan", bucket: "b2" },
          { id: "c4", text: "Menukar data mentah yang banyak kepada laporan", bucket: "b2" },
          { id: "c5", text: "Membina aplikasi untuk telefon pintar", bucket: "b3" },
        ],
        explanation: "Keselamatan data melindungi maklumat, analitik mencari makna daripada data, dan kandungan mudah alih menghasilkan aplikasi bagi peranti seperti telefon.",
      },
      {
        id: "f5-1.1.7-q18",
        kind: "multi",
        skill: "recall",
        prompt: "Pilih EMPAT bidang utama dalam pengkomputeran.",
        options: [
          { id: "a", text: "Pembuatan kabel dan perumah komputer" },
          { id: "b", text: "Sokongan maklumat dan perkhidmatan" },
          { id: "c", text: "Penjualan dan pemasaran komputer" },
          { id: "d", text: "Web dan komunikasi digital" },
          { id: "e", text: "Sistem rangkaian dan keselamatan rangkaian" },
          { id: "f", text: "Pengaturcaraan dan pembangunan perisian" },
        ],
        answer: ["b", "d", "e", "f"],
        explanation: "Empat bidang utama ialah rangkaian, sokongan maklumat, pengaturcaraan, serta web dan komunikasi digital. Menjual atau membuat barang komputer bukan bidang pengkomputeran.",
      },
      {
        id: "f5-1.1.7-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah permintaan terhadap kerjaya penganalisis keselamatan data, pentadbir keselamatan rangkaian dan pentadbir keselamatan sistem meningkat secara mendadak?",
        options: [
          {
            id: "a",
            text: "Kerana pengkomputeran awan dan pemayaan menuntut kepakaran penyulitan, pengesahan, firewall serta anti-malware",
          },
          {
            id: "b",
            text: "Kerana syarikat tidak lagi menggunakan pangkalan data atau rangkaian Internet",
          },
          {
            id: "c",
            text: "Kerana semua bahasa pengaturcaraan aras tinggi telah dimansuhkan",
          },
          {
            id: "d",
            text: "Kerana pengguna kini hanya menggunakan komputer secara stand alone, jadi setiap komputer perlu dikawal oleh pentadbir sendiri",
          },
        ],
        answer: "a",
        explanation:
          "Peralihan industri kepada pengkomputeran awan dan pemayaan meningkatkan keperluan perlindungan infrastruktur keselamatan data terhadap ancaman siber.",
      },
      {
        id: "f5-1.1.7-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Farah mahir dalam bahasa HTML, JavaScript, AJAX dan PHP serta menggunakan Adobe Photoshop untuk membina portal interaktif. Bidang utama pengkomputeran manakah yang paling sesuai untuk kerjaya Farah?",
        options: [
          {
            id: "a",
            text: "Sistem rangkaian dan keselamatan rangkaian",
            misconception: "mc-f5-1a-computing-careers",
          },
          {
            id: "b",
            text: "Sokongan maklumat dan perkhidmatan",
            misconception: "mc-f5-1a-computing-careers",
          },
          { id: "c", text: "Web dan komunikasi digital" },
          {
            id: "d",
            text: "Forensik jenayah ketenteraan",
            misconception: "mc-f5-1a-computing-careers",
          },
        ],
        answer: "c",
        explanation:
          "Kemahiran JavaScript, HTML, AJAX, PHP serta perisian multimedia seperti Adobe Photoshop merupakan kemahiran teras bagi bidang Web dan komunikasi digital.",
      },
      {
        id: "f5-1.1.7-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apakah peranan utama pakar dalam elemen mutakhir Data Raya (Big Data) serta kecerdasan perniagaan dan analitik (business intelligence & analytics)?",
        options: [
          {
            id: "a",
            text: "Memasang dan menyelenggara kabel rangkaian kawasan tempatan (LAN) di makmal komputer sekolah",
            misconception: "mc-f5-1a-computing-careers",
          },
          {
            id: "b",
            text: "Menganalisis dan menterjemah data mentah yang besar kepada maklumat berguna untuk membuat keputusan",
          },
          {
            id: "c",
            text: "Menulis kod mesin perduaan bagi menggantikan papan kekunci fizikal",
          },
          {
            id: "d",
            text: "Menyalin perisian analitik komersial tanpa lesen untuk mengurangkan kos operasi syarikat yang menyimpan data raya",
            misconception: "mc-f5-1a-ethics-permission",
          },
        ],
        answer: "b",
        explanation:
          "Pakar data raya dan analitik perniagaan berperanan mengubah kuantiti data mentah yang besar menjadi maklumat dan laporan bermakna bagi menyokong keputusan organisasi.",
      },
      {
        id: "f5-1.1.7-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Tiga elemen mutakhir yang dikenal pasti menjadi komponen utama infrastruktur industri dan memacu pembangunan kerjaya baharu pengkomputeran ialah:",
        options: [
          {
            id: "a",
            text: "Mudah alih, keselamatan data, serta data raya dan kecerdasan perniagaan & analitik",
          },
          {
            id: "b",
            text: "Cakera liut, komputer meja stand alone dan rangkaian dail (dial-up) berkelajuan rendah",
          },
          {
            id: "c",
            text: "Pemproses berbilang teras, ingatan para dan cakera keras berkapasiti tinggi",
          },
          {
            id: "d",
            text: "Phishing, malware dan cetak rompak perisian",
          },
        ],
        answer: "a",
        explanation:
          "Buku teks menggariskan tiga elemen mutakhir pemacu kerjaya baharu pengkomputeran: (1) Mudah Alih, (2) Keselamatan data, dan (3) Data raya serta kecerdasan perniagaan & analitik.",
      },
      {
        id: "f5-1.1.7-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Kerjaya dalam pengkomputeran berhubung kait dengan apakah kerja bagi komponen sistem seperti perisian dan perkakasan?",
        options: [
          { id: "a", text: "Pengiklanan, penjualan, penghantaran dan pembungkusan" },
          { id: "b", text: "Reka bentuk, penciptaan, pengurusan dan penyelenggaraan" },
          { id: "c", text: "Pengeluaran lesen, kutipan cukai dan penguatkuasaan undang-undang" },
          { id: "d", text: "Penyalinan, penerbitan semula dan pengedaran karya" },
        ],
        answer: "b",
        explanation: "Kerjaya pengkomputeran meliputi seluruh hayat sesuatu sistem: direka bentuk, dicipta, diurus dan diselenggara.",
      },
      {
        id: "f5-1.1.7-q12",
        kind: "match",
        skill: "apply",
        prompt: "Empat orang bekas murid menceritakan kerja mereka. Padankan setiap orang dengan bidang utama pengkomputeran yang betul.",
        pairs: [
          { id: "p1", left: "Hana: 'Saya mengurus pangkalan data dan memberi sokongan teknikal kepada syarikat.'", right: "Sokongan maklumat dan perkhidmatan", misconception: "mc-f5-1a-computing-careers" },
          { id: "p2", left: "Jason: 'Saya membuat audit keselamatan dan mentadbir firewall.'", right: "Sistem rangkaian dan keselamatan rangkaian", misconception: "mc-f5-1a-computing-careers" },
          { id: "p3", left: "Kavitha: 'Saya ialah jurutera sistem yang mengemaskinikan perisian komputer.'", right: "Pengaturcaraan dan pembangunan perisian", misconception: "mc-f5-1a-computing-careers" },
          { id: "p4", left: "Amir: 'Saya mereka grafik dan media interaktif untuk laman web.'", right: "Web dan komunikasi digital", misconception: "mc-f5-1a-computing-careers" },
        ],
        explanation: "Cari kata kunci dalam kerja mereka: pangkalan data dan sokongan, audit dan firewall, jurutera perisian, serta grafik dan media interaktif.",
      },
      {
        id: "f5-1.1.7-q13",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap keperluan syarikat dengan elemen mutakhir pengkomputeran yang berkaitan.",
        pairs: [
          { id: "p1", left: "Membina aplikasi pesanan makanan untuk tablet dan telefon", right: "Mudah alih" },
          { id: "p2", left: "Mengupah pakar pengurusan sijil dan anti-malware", right: "Keselamatan data" },
          { id: "p3", left: "Menukar jutaan rekod jualan mentah kepada laporan untuk pengurus", right: "Data raya serta kecerdasan perniagaan dan analitik" },
        ],
        explanation: "Mudah alih ialah aplikasi bagi peranti selain komputer, keselamatan data melindungi maklumat, dan data raya menukar data mentah yang besar kepada maklumat berguna.",
      },
      {
        id: "f5-1.1.7-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah pasar raya mahu mengupah pengurus data raya. Calon manakah yang paling sesuai?",
        options: [
          { id: "a", text: "Farhan, yang tahu mendapatkan, menganalisis dan melaporkan data" },
          { id: "b", text: "Chong, yang mahir memasang kabel rangkaian dan menyelenggara pelayan", misconception: "mc-f5-1a-computing-careers" },
          { id: "c", text: "Priya, yang mahir menyunting gambar dengan Adobe Photoshop", misconception: "mc-f5-1a-computing-careers" },
          { id: "d", text: "Zaid, yang tahu membangunkan aplikasi permainan untuk telefon pintar", misconception: "mc-f5-1a-computing-careers" },
        ],
        answer: "a",
        explanation: "Data mentah hanya berguna selepas ditafsir. Oleh itu, pengurus data perlu tahu cara mendapatkan data, menganalisis dan melaporkannya.",
      },
      {
        id: "f5-1.1.7-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Antara projek berikut, yang manakah tergolong dalam elemen **mudah alih**?",
        options: [
          { id: "a", text: "Audit keselamatan bagi pelayan sebuah bank" },
          { id: "b", text: "Laporan jualan tahunan daripada data mentah" },
          { id: "c", text: "Pangkalan data pekerja pada komputer meja" },
          { id: "d", text: "Aplikasi senaman untuk jam tangan pintar" },
        ],
        answer: "d",
        explanation: "Elemen mudah alih melibatkan aplikasi dan kandungan bagi peranti selain komputer. Jam tangan pintar ialah peranti seperti itu.",
      },
      {
        id: "f5-1.1.7-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Sebuah syarikat memerlukan seseorang untuk menyelenggara sistem maklumat perniagaan dan mencadangkan perisian serta perkakasan yang sesuai. Bidang manakah yang perlu dicari?",
        options: [
          { id: "a", text: "Web dan komunikasi digital", misconception: "mc-f5-1a-computing-careers" },
          { id: "b", text: "Pengaturcaraan dan pembangunan perisian", misconception: "mc-f5-1a-computing-careers" },
          { id: "c", text: "Sokongan maklumat dan perkhidmatan" },
          { id: "d", text: "Sistem rangkaian dan keselamatan rangkaian", misconception: "mc-f5-1a-computing-careers" },
        ],
        answer: "c",
        explanation: "Bidang sokongan maklumat dan perkhidmatan membantu perniagaan menggunakan sistem komputer, termasuk memberi cadangan perisian dan perkakasan.",
      },
    ],
  },

  // =========================================================================
  // 8. f5-1.1 — BOSS: Cabaran Penguasaan 1.1: Komputer dan Impak
  // =========================================================================
  {
    id: "f5-1.1",
    code: "1.1",
    title: "Cabaran Penguasaan 1.1: Komputer dan Impak",
    titleMs: "Cabaran Penguasaan 1.1: Komputer dan Impak",
    boss: true,
    game: "escape-room",
    objective:
      "Mengintegrasikan pemahaman tentang kesan inovasi pengkomputeran, etika, keselamatan data rangkaian, Caesar Cipher, implikasi cetak rompak/penggodaman, undang-undang siber dan kerjaya pengkomputeran.",
    draw: 9,
    items: [
      {
        id: "f5-1.1-b01",
        kind: "input",
        skill: "apply",
        prompt:
          "Kunci 1: Sulitkan kata laluan teks biasa `KUNCI` menggunakan Caesar Cipher dengan nilai anjakan `n = 3`. Taipkan teks sifer yang terhasil.",
        accept: ["NXQFL"],
        inputMode: "text",
        placeholder: "Taip teks sifer",
        traps: [
          { answer: "HRKZF", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "MWPEK", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Anjakan +3 bagi setiap huruf: K→N, U→X, N→Q, C→F, I→L menghasilkan teks sifer NXQFL.",
      },
      {
        id: "f5-1.1-b02",
        kind: "input",
        skill: "apply",
        prompt:
          "Kunci 2: Nyahsulitkan pembayang lokasi `VWRU VXNDQ` daripada aktiviti pencarian harta karun menggunakan Caesar Cipher dengan nilai anjakan `n = 3`.",
        accept: ["STOR SUKAN"],
        inputMode: "text",
        placeholder: "Taip lokasi teks biasa",
        traps: [
          { answer: "YZUX YAQGT", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "TUPS TVLBO", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation:
          "Menolak anjakan 3 pada setiap huruf: VWRU → STOR dan VXNDQ → SUKAN, membentuk lokasi STOR SUKAN.",
      },
      {
        id: "f5-1.1-b03",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Kunci 3: Asingkan ciri undang-undang siber berikut mengikut negara yang tepat berdasarkan Jadual 1.1.2.",
        buckets: [
          { id: "as", label: "Amerika Syarikat" },
          { id: "china", label: "China" },
          { id: "malaysia", label: "Malaysia" },
        ],
        cards: [
          {
            id: "c1",
            text: "Akta Jenayah Komputer 1986 di bawah Department of Justice",
            bucket: "as",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "c2",
            text: "Tidak menghalang perjudian dalam talian yang sah dan ada kebebasan bersuara",
            bucket: "as",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "c3",
            text: "Menyekat media sosial seperti Facebook menerusi The Great Firewall of China",
            bucket: "china",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "c4",
            text: "Cybersecurity Law yang dikuatkuasakan oleh Public Security Bureau (PSB)",
            bucket: "china",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "c5",
            text: "Tiada sekatan media sosial (BoG ke-7 MSC) tetapi kelucahan dan perjudian dilarang",
            bucket: "malaysia",
            misconception: "mc-f5-1a-country-cyberlaw",
          },
          {
            id: "c6",
            text: "Dikawal selia oleh SKMM dan CyberSecurity Malaysia di bawah Akta Jenayah Komputer 1997",
            bucket: "malaysia",
            misconception: "mc-f5-1a-malaysia-cyberlaw",
          },
        ],
        explanation: "Amerika Syarikat: Akta Jenayah Komputer 1986 di bawah Department of Justice, dan perjudian dalam talian yang sah tidak dihalang serta ada kebebasan bersuara. China: media sosial seperti Facebook disekat menerusi The Great Firewall of China, dan Cybersecurity Law dikuatkuasakan oleh Public Security Bureau (PSB). Malaysia: tiada sekatan media sosial (BoG ke-7 MSC) tetapi kelucahan dan perjudian dilarang, dan dikawal selia oleh SKMM serta CyberSecurity Malaysia di bawah Akta Jenayah Komputer 1997. Nota: Jadual 1.1.2 buku teks mengaitkan undang-undang China dengan tahun 1997, tetapi Cybersecurity Law China sebenarnya diluluskan pada 2016 dan berkuat kuasa pada 2017.",
      },
      {
        id: "f5-1.1-b04",
        kind: "match",
        skill: "understand",
        prompt:
          "Kunci 4: Padankan setiap senario keselamatan atau kerjaya dengan konsep Bab 1.1 yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Penyulitan dan nyahsulit menggunakan pasangan kunci yang berlainan",
            right: "Penyulitan tidak simetri (Asymmetric encryption)",
          },
          {
            id: "p2",
            left: "E-mel palsu menyamar sebagai bank untuk memperdaya mangsa menyerahkan kata laluan",
            right: "Serangan Phishing",
          },
          {
            id: "p3",
            left: "Kata laluan digabungkan dengan nombor kunci keselamatan tambahan atau biometrik",
            right: "Dua pengesahan (Double verification)",
          },
          {
            id: "p4",
            left: "Mengintegrasikan pengurusan perniagaan, analisis data dan pentadbiran pangkalan data",
            right: "Bidang sokongan maklumat dan perkhidmatan",
          },
        ],
        explanation: "Penyulitan dan nyahsulit menggunakan pasangan kunci yang berlainan merujuk kepada penyulitan tidak simetri (Asymmetric encryption); E-mel palsu menyamar sebagai bank untuk memperdaya mangsa menyerahkan kata laluan merujuk kepada serangan Phishing; Kata laluan digabungkan dengan nombor kunci keselamatan tambahan atau biometrik merujuk kepada dua pengesahan (Double verification).",
      },
      {
        id: "f5-1.1-b05",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 5: Pilih SEMUA implikasi sosial dan ekonomi kepada negara akibat aktiviti penggodaman serta cetak rompak perisian.",
        options: [
          { id: "a", text: "Mengancam industri kreatif dan perisian negara" },
          { id: "b", text: "Hilangnya keyakinan pelabur asing untuk membiayai R&D di negara kita" },
          { id: "c", text: "Wujud pengangguran apabila syarikat perisian dan e-niaga menghentikan operasi" },
          { id: "d", text: "Negara kehilangan pendapatan daripada hasil kutipan cukai" },
          {
            id: "e",
            text: "Pengeluaran produk perisian asli tempatan meningkat dengan pesat",
            misconception: "mc-f5-1a-piracy-vs-hacking",
          },
        ],
        answer: ["a", "b", "c", "d"],
        explanation:
          "Penggodaman dan cetak rompak mengancam industri kreatif, mengurangkan pengeluaran produk asli, menghilangkan keyakinan pelabur, mewujudkan pengangguran dan menjejaskan ekonomi/cukai negara.",
      },
      {
        id: "f5-1.1-b06",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 6: Seorang murid menulis langkah keselamatan akaun dalam senarai semak di bawah, tetapi SATU baris mengandungi amalan yang SALAH dan berbahaya. Tekan baris yang bermasalah itu.",
        lines: [
          "1. Aktifkan dua pengesahan (double verification) pada akaun e-mel dan perbankan.",
          "2. Gunakan kata laluan berasaskan tarikh lahir sendiri sepanjang 6 angka supaya tidak lupa.",
          "3. Gunakan perkhidmatan encrypted email seperti SafeGmail apabila menghantar dokumen sensitif.",
          "4. Elakkan log masuk akaun kewangan semasa menggunakan rangkaian Wi-Fi awam terbuka.",
        ],
        answer: 1,
        lineTraps: {
          "0": "mc-f5-1a-double-verification",
          "2": "mc-f5-1a-plaintext-vs-ciphertext",
          "3": "mc-f5-1a-phishing-vs-malware",
        },
        explanation:
          "Baris ke-2 salah kerana kata laluan tidak boleh menggunakan maklumat peribadi seperti tarikh lahir dan mestilah panjang 8 hingga 12 aksara dengan gabungan huruf, nombor serta simbol.",
      },
      {
        id: "f5-1.1-b07",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 7: Kelaskan setiap tindakan berikut kepada Perlakuan Beretika atau Perlakuan Tidak Beretika menurut panduan Institut Etika Komputer.",
        buckets: [
          { id: "beretika", label: "Perlakuan Beretika" },
          { id: "tidak-beretika", label: "Perlakuan Tidak Beretika" },
        ],
        cards: [
          {
            id: "c1",
            text: "Mempertimbangkan kesan sosial kepada kanak-kanak sebelum menerbitkan aplikasi permainan",
            bucket: "beretika",
          },
          {
            id: "c2",
            text: "Bertimbang rasa terhadap pengguna komputer baharu dan berbudi bahasa dalam talian",
            bucket: "beretika",
          },
          {
            id: "c3",
            text: "Membaca e-mel peribadi pekerja atau rakan tanpa pengetahuan mereka",
            bucket: "tidak-beretika",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "c4",
            text: "Menyebarkan maklumat yang diubah suai untuk merosakkan nama baik seseorang",
            bucket: "tidak-beretika",
            misconception: "mc-f5-1a-ethics-permission",
          },
          {
            id: "c5",
            text: "Menggunakan perisian tulen mengikut bilangan lesen perkakasan yang dibeli",
            bucket: "beretika",
          },
        ],
        explanation: "Tanya sama ada tindakan itu menghormati orang lain. Memikirkan kesan kepada pengguna dan membayar lesen ialah tindakan beretika. Membaca e-mel orang tanpa izin menceroboh privasi, dan mengubah maklumat untuk memburukkan nama ialah fitnah.",
      },
      {
        id: "f5-1.1-b08",
        kind: "match",
        skill: "recall",
        prompt:
          "Kunci 8: Padankan empat fungsi utama kriptografi dengan istilah bahasa Inggerisnya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "Memelihara privasi maklumat",
            right: "Confidentiality",
          },
          {
            id: "p2",
            left: "Menjamin ketulenan identiti pengirim",
            right: "Authentication",
          },
          {
            id: "p3",
            left: "Memastikan data tidak diubah secara haram",
            right: "Integrity",
          },
          {
            id: "p4",
            left: "Mengelakkan penafian atau penipuan transaksi",
            right: "Nonrepudiation",
          },
        ],
        explanation: "Memelihara privasi maklumat merujuk kepada confidentiality; Menjamin ketulenan identiti pengirim merujuk kepada authentication; Memastikan data tidak diubah secara haram merujuk kepada integrity.",
      },
      {
        id: "f5-1.1-b09",
        kind: "multi",
        skill: "understand",
        prompt:
          "Kunci 9: Pilih SEMUA situasi yang dikategorikan sebagai jenayah siber dari perspektif keselamatan negara.",
        options: [
          { id: "a", text: "Serangan siber ke atas sistem kawalan trafik udara lapangan terbang" },
          { id: "b", text: "Pencerobohan pengganas siber terhadap sistem penjana elektrik nasional" },
          { id: "c", text: "Serangan hacktivism terhadap portal rasmi sistem pertahanan dan ketenteraan" },
          {
            id: "d",
            text: "Menyalin sebuah lagu MP3 berhak cipta ke dalam pemacu pena peribadi",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
          {
            id: "e",
            text: "Menerima e-mel skim cepat kaya dalam peti masuk peribadi",
            misconception: "mc-f5-1a-cybercrime-perspective",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Serangan terhadap infrastruktur kritikal negara (trafik udara, penjana elektrik, ketenteraan, telekomunikasi, sistem kerajaan) dan hacktivism termasuk dalam perspektif keselamatan negara.",
      },
      {
        id: "f5-1.1-b10",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Kunci 10: Dalam proses komunikasi penyulitan simetri, apakah urutan perubahan bentuk mesej daripada penghantar kepada penerima?",
        options: [
          {
            id: "a",
            text: "Teks biasa → disulitkan dengan kunci K menjadi teks sifer → dihantar melalui medium → dinyahsulit dengan kunci K yang sama menjadi teks biasa",
          },
          {
            id: "b",
            text: "Teks sifer → disulitkan menjadi teks biasa → dihantar melalui medium → dinyahsulit menjadi teks sifer",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "c",
            text: "Teks biasa → disulitkan dengan kunci A → dihantar melalui medium → dinyahsulit dengan kunci B yang berlainan",
            misconception: "mc-f5-1a-symmetric-vs-asymmetric",
          },
          {
            id: "d",
            text: "Teks biasa → dihantar terus tanpa perubahan → disulitkan oleh penerima menjadi teks sifer",
          },
        ],
        answer: "a",
        explanation:
          "Rajah 1.1.4 menunjukkan dalam penyulitan simetri, teks biasa penghantar disulitkan kepada teks sifer dan dinyahsulit semula kepada teks biasa oleh penerima menggunakan kunci yang sama.",
      },
      {
        id: "f5-1.1-b11",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Kunci 11: Amir ditugaskan membangunkan aplikasi perisian desktop menggunakan bahasa Java, C# dan C++. Di bawah bidang utama pengkomputeran manakah kerjaya Amir dikelaskan?",
        options: [
          {
            id: "a",
            text: "Sistem rangkaian dan keselamatan rangkaian",
            misconception: "mc-f5-1a-computing-careers",
          },
          { id: "b", text: "Pengaturcaraan dan pembangunan perisian" },
          {
            id: "c",
            text: "Sokongan maklumat dan perkhidmatan",
            misconception: "mc-f5-1a-computing-careers",
          },
          {
            id: "d",
            text: "Web dan komunikasi digital",
            misconception: "mc-f5-1a-computing-careers",
          },
        ],
        answer: "b",
        explanation:
          "Menurut Jadual 1.1.3, penguasaan Java, C#, C++, .Net, SharePoint dan Python bagi mereka bentuk serta membangunkan perisian sistem berada di bawah bidang Pengaturcaraan dan pembangunan perisian.",
      },
      {
        id: "f5-1.1-b12",
        kind: "input",
        skill: "apply",
        prompt: "Kunci 12: Nama satu jenayah siber disulitkan menjadi `RJKUJKPI` dengan Caesar Cipher, `n = 2`. Nyahsulitkan nama itu.",
        accept: ["PHISHING"],
        placeholder: "Jenayah siber...",
        traps: [
          { answer: "TLMWLMRK", misconception: "mc-f5-1a-caesar-direction" },
          { answer: "QIJTIJOH", misconception: "mc-f5-1a-caesar-off-by-one" },
        ],
        explanation: "Gerakkan setiap huruf 2 langkah ke kiri: R→P, J→H, K→I, U→S, P→N, I→G. Jawapannya `PHISHING`, iaitu kecurian maklumat melalui e-mel yang menipu.",
      },
      {
        id: "f5-1.1-b13",
        kind: "multi",
        skill: "analyse",
        prompt: "Kunci 13: Pilih SEMUA pernyataan yang benar tentang undang-undang siber.",
        options: [
          { id: "a", text: "Pihak berkuasa menetapkannya untuk menghukum pesalah dalam talian" },
          { id: "b", text: "Takrifan jenayah siber adalah sama di semua negara", misconception: "mc-f5-1a-country-cyberlaw" },
          { id: "c", text: "Hukumannya bergantung pada polisi pemerintahan negara" },
          { id: "d", text: "Sesebuah negara mampu menangani jenayah siber tanpa bantuan negara lain" },
          { id: "e", text: "Judi dalam talian ialah jenayah di negara-negara Islam" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Setiap negara mentakrifkan dan menghukum jenayah siber mengikut polisinya. Namun, jenayah siber merentas sempadan, jadi negara-negara perlu bekerjasama.",
      },
      {
        id: "f5-1.1-b14",
        kind: "order",
        skill: "recall",
        prompt: "Kunci 14: Menurut buku teks (hlm. 3), susun perkembangan teknologi rangkaian daripada yang paling awal hingga yang paling baharu.",
        steps: [
          { id: "s1", text: "Komputer beroperasi secara sendirian (stand alone)" },
          { id: "s2", text: "Komputer di kawasan tempatan dihubungkan (LAN)" },
          { id: "s3", text: "Komputer di kawasan yang luas dihubungkan (WAN)" },
          { id: "s4", text: "Internet tercipta" },
        ],
        explanation: "Rangkaian berkembang daripada kecil kepada besar: komputer sendirian, kawasan tempatan, kawasan luas, dan akhirnya Internet.",
      },
      {
        id: "f5-1.1-b15",
        kind: "match",
        skill: "apply",
        prompt: "Kunci 15: Padankan setiap perbuatan dengan panduan etika yang dilanggar.",
        pairs: [
          { id: "p1", left: "Mencuri data akaun mangsa untuk mendapatkan wang", right: "Dilarang menggunakan komputer untuk mencuri" },
          { id: "p2", left: "Mengubah maklumat tentang jiran lalu menyebarkannya", right: "Dilarang bertindak sebagai saksi palsu" },
          { id: "p3", left: "Menyebarkan virus supaya fail orang lain rosak", right: "Dilarang berniat membahayakan orang lain" },
          { id: "p4", left: "Menjual permainan ganas untuk kanak-kanak kecil", right: "Mempertimbangkan kesan sosial program yang dibangunkan" },
        ],
        explanation: "Kenal pasti niat atau kesan utama setiap perbuatan: mengambil harta, memburukkan nama, merosakkan fail, atau memberi pengaruh buruk kepada masyarakat.",
      },
      {
        id: "f5-1.1-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 16: Nota Wei Jie tentang kriptografi mengandungi SATU baris yang salah. Tekan baris itu.",
        lines: [
          "Kriptografi menangani masalah keselamatan data.",
          "Teks biasa ialah data sebelum disulitkan.",
          "Penyulitan menukar teks biasa kepada teks sifer.",
          "Penyulitan simetri menggunakan pasangan kunci yang berlainan.",
          "Nyahsulit menukar teks sifer kepada teks biasa.",
        ],
        answer: 3,
        explanation: "Simetri bermaksud kunci yang sama digunakan untuk menyulit dan menyahsulit. Pasangan kunci yang berlainan ialah ciri penyulitan tidak simetri.",
      },
      {
        id: "f5-1.1-b17",
        kind: "sort",
        skill: "analyse",
        prompt: "Kunci 17: Sebuah pusat aduan menerima enam laporan. Kelaskan setiap laporan mengikut perspektif jenayah siber.",
        buckets: [
          { id: "b1", label: "Pengguna persendirian dan institusi" },
          { id: "b2", label: "Keselamatan negara" },
        ],
        cards: [
          { id: "c1", text: "Akaun media sosial seorang murid digodam", bucket: "b1", misconception: "mc-f5-1a-cybercrime-perspective" },
          { id: "c2", text: "Laman web palsu meniru kedai dalam talian", bucket: "b1" },
          { id: "c3", text: "Seorang remaja dibuli dalam kumpulan sembang", bucket: "b1" },
          { id: "c4", text: "Pengganas siber melumpuhkan rangkaian telekomunikasi seluruh negara", bucket: "b2", misconception: "mc-f5-1a-cybercrime-perspective" },
          { id: "c5", text: "Sistem ketenteraan diceroboh dari luar negara", bucket: "b2" },
          { id: "c6", text: "Aktivis menggodam sistem kerajaan sebagai bantahan (hacktivism)", bucket: "b2", misconception: "mc-f5-1a-cybercrime-perspective" },
        ],
        explanation: "Tanya siapa sasarannya. Jika sasaran ialah individu atau syarikat, ia dari perspektif pengguna dan institusi. Jika infrastruktur kritikal atau sistem kerajaan diserang, ia mengancam keselamatan negara.",
      },
      {
        id: "f5-1.1-b18",
        kind: "mcq",
        skill: "understand",
        prompt: "Kunci 18: Seorang pekerja masuk ke sistem gaji syarikat tanpa kuasa dan mengubah jumlah gajinya. Akta Malaysia manakah yang paling sesuai digunakan?",
        options: [
          { id: "a", text: "Akta Hak Cipta", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "b", text: "Akta Teleperubatan", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "c", text: "Akta Tandatangan Digital", misconception: "mc-f5-1a-malaysia-cyberlaw" },
          { id: "d", text: "Akta Jenayah Komputer" },
        ],
        answer: "d",
        explanation: "Akses secara tidak sah atau mengubah program atau data dalam komputer ialah kesalahan di bawah Akta Jenayah Komputer.",
      },
    ],
  },

  // =========================================================================
  // 9. f5-1.2.1 — Kitaran Capai-Nyahkod-Laksana (FDE)
  // =========================================================================
  {
    id: "f5-1.2.1",
    code: "1.2.1",
    title: "Kitaran Capai-Nyahkod-Laksana (FDE)",
    titleMs: "Kitaran Capai-Nyahkod-Laksana (FDE)",
    game: "rank-order",
    objective:
      "Menjelaskan urutan proses dalam kitaran mesin Capai-Nyahkod-Laksana (Fetch-Decode-Execute Cycle) serta interaksi antara ingatan utama (RAM), Unit Kawalan, Daftar dan ALU.",
    draw: 8,
    items: [
      {
        id: "f5-1.2.1-q01",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun proses pemprosesan data dan arahan dalam kitaran mesin (FDE) daripada kemasukan input sehingga hasil dipaparkan pada peranti output.",
        steps: [
          {
            id: "s1",
            text: "Data dan arahan daripada peranti input disalin ke dalam ingatan utama (RAM).",
          },
          {
            id: "s2",
            text: "Capai (Fetch): Unit Kawalan memberi isyarat supaya pemproses mencapai data dan arahan dari ingatan utama ke dalam daftar.",
          },
          {
            id: "s3",
            text: "Nyahkod (Decode): Unit Kawalan menyahkod atau menterjemah arahan bagi menentukan jenis operasi yang akan dilaksanakan oleh ALU.",
          },
          {
            id: "s4",
            text: "Laksana (Execute): Pemproses melaksanakan operasi aritmetik dan logik terhadap data di ALU seperti yang dinyatakan oleh arahan.",
          },
          {
            id: "s5",
            text: "Hasil akhir pemprosesan dihantar dari daftar ke ingatan utama untuk dipamerkan melalui peranti output.",
          },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation:
          "Kitaran mesin sentiasa mengikut tertib Capai (Fetch) dari RAM ke daftar, Nyahkod (Decode) oleh Unit Kawalan, dan Laksana (Execute) oleh ALU sebelum hasil akhir dipulangkan ke RAM untuk output.",
      },
      {
        id: "f5-1.2.1-q02",
        kind: "order",
        skill: "trace",
        prompt:
          "Susun semula rumusan lima langkah kitaran Capai-Nyahkod-Laksana yang melibatkan pemeriksaan kaunter program (Program Counter) oleh pemproses.",
        steps: [
          {
            id: "s1",
            text: "Pemproses memeriksa kaunter program untuk melihat arahan yang akan dilaksanakan.",
          },
          {
            id: "s2",
            text: "Kaunter program memberikan nilai alamat dalam memori yang menyimpan arahan seterusnya.",
          },
          {
            id: "s3",
            text: "Pemproses mencapai nilai arahan dari lokasi memori yang ditunjukkan.",
          },
          {
            id: "s4",
            text: "Arahan yang telah dicapai dinyahkod dan dilaksanakan oleh pemproses.",
          },
          {
            id: "s5",
            text: "Pemproses kembali semula ke kaunter program untuk mencari arahan seterusnya dan mengulang kitaran sehingga program tamat.",
          },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation:
          "Pemproses merujuk kaunter program untuk mendapatkan alamat memori, mencapai arahan dari memori, menyahkod serta melaksanakannya, dan berulang sehingga semua arahan selesai.",
      },
      {
        id: "f5-1.2.1-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Berdasarkan analogi aktiviti kumpulan kad teks sifer dalam buku teks, susun langkah kerja ahli kumpulan supaya sepadan dengan kitaran Capai-Nyahkod-Laksana.",
        steps: [
          {
            id: "s1",
            text: "Ahli pertama memegang sepuluh keping kad teks sifer yang mewakili senarai arahan di dalam ingatan utama.",
          },
          {
            id: "s2",
            text: "Ahli kedua mengambil kad pertama daripada ahli pertama (mewakili fasa Capai / Fetch).",
          },
          {
            id: "s3",
            text: "Ahli kedua menyahsulit teks sifer pada kad tersebut untuk memahami tugasan (mewakili fasa Nyahkod / Decode).",
          },
          {
            id: "s4",
            text: "Ahli ketiga menjalankan tugasan berdasarkan arahan yang telah dinyahsulitkan (mewakili fasa Laksana / Execute).",
          },
          {
            id: "s5",
            text: "Langkah mengambil, menyahsulit dan menjalankan tugasan diulangi bagi kad-kad seterusnya sehingga kesemua kad selesai.",
          },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation:
          "Mengambil kad mewakili Capai (Fetch), menyahsulit maksud kad mewakili Nyahkod (Decode), dan melakukan tugasan mewakili Laksana (Execute).",
      },
      {
        id: "f5-1.2.1-q04",
        kind: "order",
        skill: "trace",
        prompt:
          "Susun pergerakan data dan isyarat antara komponen komputer apabila pengguna melakukan pengiraan `15 + 20`.",
        steps: [
          {
            id: "s1",
            text: "Peranti input (papan kekunci) menukar ketukan nombor 15, 20 dan operasi tambah kepada bentuk perduaan untuk disimpan di RAM.",
          },
          {
            id: "s2",
            text: "Unit Kawalan mengarahkan arahan tambah dan nilai data dicapai dari RAM lalu disimpan sementara di dalam Daftar CPU.",
          },
          {
            id: "s3",
            text: "Unit Kawalan menyahkod arahan perduaan tersebut dan mengenal pasti operasi penambahan perlu dijalankan.",
          },
          {
            id: "s4",
            text: "ALU menerima nilai dari Daftar dan melaksanakan penambahan 15 + 20 menghasilkan 35.",
          },
          {
            id: "s5",
            text: "Nilai 35 disimpan sementara di Daftar sebelum dihantar ke RAM dan dipaparkan pada skrin monitor.",
          },
        ],
        misconception: "mc-f5-1a-cu-vs-alu",
        explanation:
          "Input masuk ke RAM dahulu, kemudian dicapai ke Daftar, dinyahkod oleh Unit Kawalan, dikira oleh ALU, dan akhirnya dihantar ke RAM untuk dipaparkan oleh peranti output.",
      },
      {
        id: "f5-1.2.1-q05",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun peranan komponen-komponen utama seni bina komputer mengikut aliran pemprosesan maklumat dari awal hingga akhir.",
        steps: [
          {
            id: "s1",
            text: "Peranti Input menerima data luaran daripada pengguna dan menukarkannya kepada bentuk yang difahami komputer.",
          },
          {
            id: "s2",
            text: "Unit Ingatan (RAM) memegang data dan set arahan secara sementara sebelum diproses.",
          },
          {
            id: "s3",
            text: "Unit Pemprosesan Pusat (CPU) menjalankan kitaran Capai-Nyahkod-Laksana menggunakan Unit Kawalan, Daftar dan ALU.",
          },
          {
            id: "s4",
            text: "Peranti Output memaparkan hasil yang telah selesai diproses kepada bentuk yang boleh difahami manusia.",
          },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation:
          "Tiga komponen utama seni bina komputer (Peranti Input/Output, Unit Ingatan dan CPU) bekerjasama mengikut aliran Input → Ingatan Utama → CPU → Output.",
      },
      {
        id: "f5-1.2.1-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah nama lain bagi kitaran capai-nyahkod-laksana (Fetch-Decode-Execute Cycle / FDE)?",
        options: [
          { id: "a", text: "Kitaran mesin atau kitaran arahan (instruction cycle)" },
          { id: "b", text: "Kitaran jam (clock cycle) yang diukur dalam unit hertz" },
          { id: "c", text: "Kitaran talian paip (pipelining) bagi arahan bertindih" },
          { id: "d", text: "Kitaran hayat pembangunan sistem (SDLC)" },
        ],
        answer: "a",
        explanation:
          "Pemprosesan data dan arahan di dalam CPU mengikut kitaran mesin (capai-nyahkod-laksana / FDE), yang juga dikenali sebagai kitaran arahan (instruction cycle).",
      },
      {
        id: "f5-1.2.1-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Komponen manakah di dalam CPU yang bertanggungjawab menyahkod (decode) atau menterjemah arahan bagi menentukan jenis operasi yang akan dilaksanakan oleh ALU?",
        options: [
          {
            id: "a",
            text: "Unit Aritmetik dan Logik (ALU)",
            misconception: "mc-f5-1a-cu-vs-alu",
          },
          { id: "b", text: "Unit Kawalan (Control Unit)" },
          {
            id: "c",
            text: "Ingatan Baca Sahaja (ROM)",
            misconception: "mc-f5-1a-cache-memory",
          },
          { id: "d", text: "Peranti Output" },
        ],
        answer: "b",
        explanation:
          "Pada fasa Nyahkod (Decode), Unit Kawalan menterjemah arahan yang dicapai untuk menentukan operasi yang perlu dilaksanakan oleh ALU.",
      },
      {
        id: "f5-1.2.1-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Mengapakah ingatan utama jenis RAM (Random Access Memory) tidak digunakan untuk menyimpan data secara kekal?",
        options: [
          {
            id: "a",
            text: "Kerana RAM bersifat meruap, iaitu kandungannya akan hilang apabila bekalan kuasa elektrik terputus",
          },
          {
            id: "b",
            text: "Kerana data di dalam RAM tidak boleh dibaca oleh pemproses sama sekali",
          },
          {
            id: "c",
            text: "Kerana kandungan RAM kekal selama-lamanya dan tidak boleh dipadamkan seperti ROM",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "d",
            text: "Kerana RAM merupakan sejenis peranti output luaran seperti pencetak",
          },
        ],
        answer: "a",
        explanation:
          "RAM bersifat meruap (volatile) yang hanya memegang data dan arahan secara sementara semasa komputer beroperasi, berbeza dengan ROM yang kekal walaupun bekalan elektrik terputus.",
      },
      {
        id: "f5-1.2.1-q09",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam kitaran Capai-Nyahkod-Laksana, apakah yang akan berlaku sekiranya proses nyahkod (decode) gagal dilakukan oleh Unit Kawalan?",
        options: [
          {
            id: "a",
            text: "ALU tetap dapat melaksanakan pengiraan dengan tepat walaupun jenis operasi tidak diketahui daripada arahan",
            misconception: "mc-f5-1a-cu-vs-alu",
          },
          {
            id: "b",
            text: "Fasa laksana tidak dapat diteruskan kerana operasi yang perlu dijalankan ke atas data tidak diketahui",
          },
          {
            id: "c",
            text: "Peranti output terus mencetak jawapan akhir secara automatik daripada papan kekunci",
          },
          {
            id: "d",
            text: "Arahan tersebut dipindahkan terus ke ROM supaya kekal selama-lamanya",
            misconception: "mc-f5-1a-cache-memory",
          },
        ],
        answer: "b",
        explanation:
          "Tanpa proses nyahkod oleh Unit Kawalan, arahan perduaan tidak dapat diterjemahkan kepada isyarat operasi bagi ALU, maka fasa laksana tidak boleh diteruskan.",
      },
      {
        id: "f5-1.2.1-q10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Di manakah data dan arahan yang baru dicapai dari ingatan utama disimpan secara sementara sementara menunggu diproses oleh ALU, serta tempat hasil pemprosesan disimpan sementara sebelum dihantar kembali ke ingatan utama?",
        options: [
          { id: "a", text: "Daftar (Register)" },
          { id: "b", text: "Pengimbas dan tetikus" },
          { id: "c", text: "Pembesar suara" },
          {
            id: "d",
            text: "Unit Aritmetik dan Logik (ALU)",
            misconception: "mc-f5-1a-cu-vs-alu",
          },
        ],
        answer: "a",
        explanation:
          "Daftar (Register) di dalam CPU berfungsi menyimpan data dan arahan secara sementara selepas dicapai dari RAM sebelum ke ALU, serta memegang hasil sementara dari ALU sebelum dihantar ke RAM.",
      },
      {
        id: "f5-1.2.1-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Komponen manakah menjadi 'otak' bagi sistem komputer, dan apakah nama lainnya?",
        options: [
          { id: "a", text: "Unit Ingatan, juga dikenali sebagai pemproses" },
          { id: "b", text: "Unit Pemprosesan Pusat (CPU), juga dikenali sebagai pemproses" },
          { id: "c", text: "Unit Pemprosesan Pusat (CPU), juga dikenali sebagai ingatan utama" },
          { id: "d", text: "Unit Ingatan, juga dikenali sebagai sistem bas" },
        ],
        answer: "b",
        explanation: "CPU melaksanakan arahan dan memproses data, seperti otak yang membuat kerja berfikir. Unit ingatan hanya memegang data dan arahan.",
      },
      {
        id: "f5-1.2.1-q12",
        kind: "mcq",
        skill: "trace",
        prompt: "Jadual di bawah menunjukkan empat sel ingatan. Apakah **kandungan** sel pada alamat `1000 0010`?",
        code: "Alamat ingatan   Kandungan ingatan\n1000 0000        1010 0000\n1000 0001        0001 0111\n1000 0010        0110 1001\n1000 0011        1100 0101",
        options: [
          { id: "a", text: "`1000 0010`" },
          { id: "b", text: "`0001 0111`" },
          { id: "c", text: "`0110 1001`" },
          { id: "d", text: "`1010 0000`" },
        ],
        answer: "c",
        explanation: "Alamat menunjukkan tempat sel itu, manakala kandungan ialah nilai yang disimpan di situ. Cari baris yang alamatnya `1000 0010`, kemudian baca nilai di sebelahnya, `0110 1001`.",
      },
      {
        id: "f5-1.2.1-q13",
        kind: "mcq",
        skill: "understand",
        prompt: "Permainan, pelayar web dan pemproses kata kelihatan sangat berbeza. Apakah persamaan **semua** perisian ini di dalam komputer?",
        options: [
          { id: "a", text: "Semuanya dibina daripada set arahan yang dikodkan dalam perduaan" },
          { id: "b", text: "Semuanya disimpan secara kekal di dalam daftar pemproses" },
          { id: "c", text: "Semuanya dilaksanakan oleh peranti output tanpa melalui pemproses" },
          { id: "d", text: "Semuanya ditulis semula dalam bahasa tabii sebelum diproses" },
        ],
        answer: "a",
        explanation: "Walau apa pun rupanya, perisian ialah kumpulan arahan. Arahan itu dikodkan dalam perduaan supaya pemproses dapat menjalankan kitaran capai-nyahkod-laksana ke atasnya.",
      },
      {
        id: "f5-1.2.1-q14",
        kind: "order",
        skill: "trace",
        prompt: "Komputer mengira harga selepas diskaun. Susun **tempat** yang dilalui oleh data daripada ingatan sehingga hasilnya dilihat oleh pengguna.",
        steps: [
          { id: "s1", text: "Ingatan utama memegang harga dan diskaun" },
          { id: "s2", text: "Daftar menerima harga dan diskaun yang dicapai" },
          { id: "s3", text: "ALU menolak diskaun daripada harga" },
          { id: "s4", text: "Daftar menyimpan sementara hasil tolak" },
          { id: "s5", text: "Ingatan utama menerima hasil akhir" },
          { id: "s6", text: "Skrin memaparkan harga baharu" },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation: "Daftar digunakan dua kali: sebelum ALU untuk memegang data yang dicapai, dan selepas ALU untuk memegang hasil sebelum dihantar ke ingatan utama.",
      },
      {
        id: "f5-1.2.1-q15",
        kind: "order",
        skill: "trace",
        prompt: "Sebuah atur cara mempunyai arahan di alamat `20` dan `21`. Susun perkara yang berlaku dalam pemproses, bermula dengan arahan pertama.",
        steps: [
          { id: "s1", text: "Kaunter program memberikan alamat `20`" },
          { id: "s2", text: "Arahan di alamat `20` dicapai dari memori" },
          { id: "s3", text: "Arahan itu dinyahkod" },
          { id: "s4", text: "Arahan itu dilaksanakan" },
          { id: "s5", text: "Selepas arahan pertama selesai, kaunter program diperiksa semula dan memberikan alamat `21`" },
        ],
        misconception: "mc-f5-1a-fde-order",
        explanation: "Setiap arahan melalui satu kitaran penuh: capai, nyahkod, laksana. Kemudian, pemproses kembali ke kaunter program untuk mencari arahan seterusnya.",
      },
      {
        id: "f5-1.2.1-q16",
        kind: "mcq",
        skill: "apply",
        prompt: "Bekalan elektrik terputus semasa Ain menaip karangan yang belum disimpan. Apakah yang berlaku kepada kandungan RAM dan ROM komputernya?",
        options: [
          { id: "a", text: "Kandungan RAM hilang, set arahan dalam ROM kekal" },
          { id: "b", text: "Kandungan RAM kekal, set arahan dalam ROM hilang", misconception: "mc-f5-1a-cache-memory" },
          { id: "c", text: "Kandungan RAM dan set arahan dalam ROM kedua-duanya hilang", misconception: "mc-f5-1a-cache-memory" },
          { id: "d", text: "Kandungan RAM dan set arahan dalam ROM kedua-duanya kekal", misconception: "mc-f5-1a-cache-memory" },
        ],
        answer: "a",
        explanation: "RAM bersifat meruap, jadi karangan yang belum disimpan hilang apabila kuasa terputus. Set arahan dalam ROM kekal selama-lamanya.",
      },
      {
        id: "f5-1.2.1-q17",
        kind: "match",
        skill: "recall",
        prompt: "Padankan setiap fasa kitaran Capai-Nyahkod-Laksana dengan perkara yang berlaku.",
        pairs: [
          { id: "p1", left: "Capai", right: "Arahan diambil dari ingatan utama" },
          { id: "p2", left: "Nyahkod", right: "Unit kawalan menterjemahkan arahan" },
          { id: "p3", left: "Laksana", right: "CPU melakukan operasi yang diarahkan" },
        ],
        explanation: "Ketiga-tiga fasa diulang bagi setiap arahan sehingga atur cara tamat.",
      },
    ],
  },

  // =========================================================================
  // 10. f5-1.2.2 — Konsep Asas Seni Bina Komputer (Von Neumann)
  // =========================================================================
  {
    id: "f5-1.2.2",
    code: "1.2.2",
    title: "Konsep Asas Seni Bina Komputer (Von Neumann)",
    titleMs: "Konsep Asas Seni Bina Komputer (Von Neumann)",
    game: "match-up",
    objective:
      "Menerangkan konsep seni bina Von Neumann merangkumi Unit Kawalan, ALU, lima jenis daftar (PC, ACC, MAR, MDR, IR), sistem jam (clock) serta sistem bas (data bus, address bus, control bus).",
    draw: 8,
    items: [
      {
        id: "f5-1.2.2-q01",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan setiap daftar khusus di dalam pemproses (CPU) dengan fungsinya dalam kitaran mesin.",
        pairs: [
          {
            id: "p1",
            left: "PC (Program Counter / Pembilang Atur Cara)",
            right: "Memegang alamat bagi arahan seterusnya yang akan dicapai dari ingatan utama",
          },
          {
            id: "p2",
            left: "MAR (Memory Address Register / Daftar Alamat Ingatan)",
            right: "Memegang alamat lokasi maklumat di dalam ingatan utama yang disalin daripada PC",
          },
          {
            id: "p3",
            left: "MDR (Memory Data Register / Daftar Data Ingatan)",
            right: "Memegang data dan arahan yang dibaca dari ingatan atau yang akan ditulis ke ingatan",
          },
          {
            id: "p4",
            left: "IR (Instruction Register / Daftar Arahan)",
            right: "Mengandungi arahan terkini yang akan dinyahkod oleh Unit Kawalan",
          },
          {
            id: "p5",
            left: "ACC (Accumulator / Daftar Pengumpuk)",
            right: "Menyimpan data yang menjadi input dan output semasa operasi ALU",
          },
        ],
        explanation: "PC (Program Counter / Pembilang Atur Cara) merujuk kepada memegang alamat bagi arahan seterusnya yang akan dicapai dari ingatan utama; MAR (Memory Address Register / Daftar Alamat Ingatan) merujuk kepada memegang alamat lokasi maklumat di dalam ingatan utama yang disalin daripada PC; MDR (Memory Data Register / Daftar Data Ingatan) merujuk kepada memegang data dan arahan yang dibaca dari ingatan atau yang akan ditulis ke ingatan.",
      },
      {
        id: "f5-1.2.2-q02",
        kind: "match",
        skill: "understand",
        prompt:
          "Padankan setiap jenis bas dalam seni bina Von Neumann dengan peranannya.",
        pairs: [
          {
            id: "p1",
            left: "Bas Data (Data Bus)",
            right: "Memindahkan data antara pemproses, ingatan utama dan peranti input/output",
          },
          {
            id: "p2",
            left: "Bas Alamat (Address Bus)",
            right: "Membawa alamat lokasi data/arahan dalam ingatan utama serta alamat peranti I/O",
          },
          {
            id: "p3",
            left: "Bas Kawalan (Control Bus)",
            right: "Membawa isyarat kawalan bagi mengawal operasi keseluruhan sistem komputer",
          },
          {
            id: "p4",
            left: "Bas Dalaman",
            right: "Menghubungkan komponen dalaman pemproses untuk bertukar-tukar maklumat",
          },
        ],
        explanation: "Nama bas menunjukkan apa yang dibawanya: data, alamat atau isyarat kawalan. Bas alamat memberitahu lokasi, kemudian bas data membawa kandungannya. Bas dalaman pula hanya berada di dalam pemproses.",
      },
      {
        id: "f5-1.2.2-q03",
        kind: "match",
        skill: "recall",
        prompt:
          "Padankan komponen utama CPU dan sistem jam berikut dengan huraian tugasnya.",
        pairs: [
          {
            id: "p1",
            left: "Unit Aritmetik dan Logik (ALU)",
            right: "Melakukan operasi tambah, tolak, darab, bahagi serta logik DAN, ATAU, TAK, XATAU",
          },
          {
            id: "p2",
            left: "Unit Kawalan (Control Unit)",
            right: "Mengandungi penyahkod arahan serta logik pemasaan dan menjana isyarat kawalan",
          },
          {
            id: "p3",
            left: "Sistem Jam (Clock System)",
            right: "Cip yang menjana denyutan elektronik pada kadar tetap (hertz) untuk menyeragamkan operasi",
          },
          {
            id: "p4",
            left: "Daftar (Register)",
            right: "Ingatan sementara berkelajuan tinggi di dalam CPU untuk memegang data dan arahan",
          },
        ],
        explanation: "ALU mengira dan membandingkan, Unit Kawalan mengarah komponen lain, dan daftar memegang data yang sedang digunakan. Sistem jam memastikan semuanya bergerak mengikut rentak yang sama.",
      },
      {
        id: "f5-1.2.2-q04",
        kind: "match",
        skill: "apply",
        prompt:
          "Padankan nilai kelajuan sistem jam pemproses berikut dengan jumlah kitaran mesin sesaat yang sepadan.",
        pairs: [
          {
            id: "p1",
            left: "1 Hz",
            right: "1 denyutan atau kitaran mesin sesaat",
          },
          {
            id: "p2",
            left: "1 MHz",
            right: "1,000,000 (1 juta) kitaran mesin sesaat",
          },
          {
            id: "p3",
            left: "160 MHz",
            right: "160,000,000 (160 juta) kitaran mesin sesaat",
          },
          {
            id: "p4",
            left: "1.3 GHz",
            right: "1,300,000,000 (1.3 bilion) kitaran mesin sesaat",
          },
        ],
        explanation: "Hertz (Hz) ialah bilangan kitaran sesaat. Mega bermaksud juta dan giga bermaksud bilion, jadi 160 MHz = 160 × 1,000,000 dan 1.3 GHz = 1.3 × 1,000,000,000.",
      },
      {
        id: "f5-1.2.2-q17",
        kind: "order",
        skill: "trace",
        prompt: "Susun aliran apabila CPU mengambil satu arahan daripada ingatan utama.",
        steps: [
          { id: "s1", text: "Alamat arahan disalin dari PC ke MAR" },
          { id: "s2", text: "Arahan dibaca dari ingatan utama ke MDR" },
          { id: "s3", text: "Arahan dihantar dari MDR ke IR" },
          { id: "s4", text: "Unit Kawalan menyahkod arahan dalam IR" },
        ],
        explanation: "MAR menyimpan alamat, MDR menyimpan kandungan yang dibaca, dan IR menyimpan arahan yang akan dinyahkod oleh Unit Kawalan.",
      },
      {
        id: "f5-1.2.2-q06",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah idea asas yang diperkenalkan oleh John Von Neumann pada tahun 1945 yang menjadi asas kepada seni bina komputer moden?",
        options: [
          {
            id: "a",
            text: "Atur cara dan data disimpan bersama di dalam ingatan dan digerakkan dari unit ingatan ke pemproses melalui sistem bas",
          },
          {
            id: "b",
            text: "Atur cara hanya boleh ditulis secara kekal pada cakera optik tanpa menggunakan ingatan utama",
          },
          {
            id: "c",
            text: "Pemproses beroperasi tanpa sebarang daftar atau sistem jam",
          },
          {
            id: "d",
            text: "Semua pengiraan aritmetik dilakukan di dalam peranti input seperti papan kekunci",
          },
        ],
        answer: "a",
        explanation:
          "Konsep seni bina Von Neumann (1945) menyimpan atur cara komputer dan data di dalam unit ingatan serta menggerakkannya antara ingatan, CPU dan I/O menggunakan sistem bas.",
      },
      {
        id: "f5-1.2.2-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Apabila kandungan dibaca dari ingatan utama ke dalam daftar MDR (Memory Data Register), ke manakah kandungan tersebut akan dihantar seterusnya?",
        options: [
          {
            id: "a",
            text: "Arahan dihantar ke IR (Daftar Arahan), manakala data dihantar ke ACC (Daftar Pengumpuk)",
          },
          {
            id: "b",
            text: "Kandungan arahan dihantar ke PC (kaunter program), manakala kandungan data dihantar ke MAR",
            misconception: "mc-f5-1a-register-roles",
          },
          {
            id: "c",
            text: "Kedua-dua arahan dan data dihantar terus ke sistem jam",
            misconception: "mc-f5-1a-clock-speed",
          },
          {
            id: "d",
            text: "Arahan dihantar ke pencetak, manakala data dipadamkan serta-merta",
          },
        ],
        answer: "a",
        explanation:
          "Menurut buku teks, MDR memegang data dan arahan yang dibaca dari ingatan: kandungan arahan dihantar ke IR untuk dinyahkod oleh Unit Kawalan, manakala kandungan data dihantar ke ACC bagi operasi ALU.",
      },
      {
        id: "f5-1.2.2-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sebuah pemproses Intel Core Duo beroperasi pada kelajuan jam `2.0 GHz`. Berapakah bilangan kitaran mesin sesaat yang mampu dilaksanakan oleh pemproses tersebut?",
        options: [
          {
            id: "a",
            text: "2,000 kitaran sesaat",
            misconception: "mc-f5-1a-clock-speed",
          },
          {
            id: "b",
            text: "2,000,000 kitaran sesaat",
            misconception: "mc-f5-1a-clock-speed",
          },
          { id: "c", text: "2,000,000,000 kitaran sesaat" },
          {
            id: "d",
            text: "200,000,000 kitaran sesaat",
            misconception: "mc-f5-1a-clock-speed",
          },
        ],
        answer: "c",
        explanation:
          "1 GHz bersamaan dengan 1,000 MHz atau 1,000,000,000 (1 bilion) kitaran sesaat. Maka 2.0 GHz = 2,000,000,000 kitaran sesaat.",
      },
      {
        id: "f5-1.2.2-q09",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bas luaran manakah yang berfungsi membawa alamat lokasi yang menempatkan data dan arahan di dalam ingatan utama serta alamat peranti input/output?",
        options: [
          {
            id: "a",
            text: "Bas data (Data bus)",
            misconception: "mc-f5-1a-system-bus",
          },
          { id: "b", text: "Bas alamat (Address bus)" },
          {
            id: "c",
            text: "Bas kawalan (Control bus)",
            misconception: "mc-f5-1a-system-bus",
          },
          { id: "d", text: "Sistem jam (Clock)" },
        ],
        answer: "b",
        explanation:
          "Bas alamat (address bus) membawa alamat lokasi ingatan utama atau alamat peranti input/output, manakala bas data memindahkan data sebenar.",
      },
      {
        id: "f5-1.2.2-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara operasi berikut, kumpulan operasi manakah yang dilaksanakan sepenuhnya oleh Unit Aritmetik dan Logik (ALU)?",
        options: [
          {
            id: "a",
            text: "Operasi tambah, tolak, darab, bahagi serta operasi logik DAN, ATAU, TAK dan XATAU",
          },
          {
            id: "b",
            text: "Menjana denyutan elektronik hertz dan mengawal pemasaan bas kawalan",
            misconception: "mc-f5-1a-cu-vs-alu",
          },
          {
            id: "c",
            text: "Menyimpan sistem pengoperasian secara kekal tanpa bekalan elektrik",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "d",
            text: "Menyahkod arahan terkini di dalam daftar IR untuk menjana isyarat kawalan",
            misconception: "mc-f5-1a-cu-vs-alu",
          },
        ],
        answer: "a",
        explanation:
          "ALU bertanggungjawab melakukan operasi aritmetik (tambah, tolak, bahagi, darab, nilai negatif) dan operasi logik (DAN, ATAU, TAK, XATAU).",
      },
      {
        id: "f5-1.2.2-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Sistem bas dalam seni bina Von Neuman terbahagi kepada dua bahagian. Apakah dua bahagian itu?",
        options: [
          { id: "a", text: "Bas data dan bas alamat", misconception: "mc-f5-1a-system-bus" },
          { id: "b", text: "Bas input dan bas output" },
          { id: "c", text: "Bas dalaman dan bas luaran" },
          { id: "d", text: "Bas linear dan bas selari" },
        ],
        answer: "c",
        explanation: "Pembahagian ini mengikut tempat: bas dalaman di dalam pemproses, bas luaran menghubungkan pemproses dengan komponen di luarnya. Bas data, bas alamat dan bas kawalan ialah jenis bas luaran.",
      },
      {
        id: "f5-1.2.2-q12",
        kind: "mcq",
        skill: "understand",
        prompt: "Sebuah pemproses perlu berhubung dengan RAM dan papan kekunci. Bahagian sistem bas manakah yang menghubungkannya?",
        options: [
          { id: "a", text: "Bas dalaman, kerana RAM dan papan kekunci ialah komponen dalaman pemproses", misconception: "mc-f5-1a-system-bus" },
          { id: "b", text: "Bas luaran, kerana RAM dan papan kekunci berada di luar pemproses" },
          { id: "c", text: "Bas dalaman, kerana hanya bas dalaman yang boleh membawa data", misconception: "mc-f5-1a-system-bus" },
          { id: "d", text: "Bas luaran, kerana ALU dan daftar berada di luar pemproses", misconception: "mc-f5-1a-system-bus" },
        ],
        answer: "b",
        explanation: "Bas luaran menghubungkan pemproses dengan ingatan serta peranti input dan output. ALU, daftar dan unit kawalan pula berada di dalam pemproses dan dihubungkan oleh bas dalaman.",
      },
      {
        id: "f5-1.2.2-q13",
        kind: "match",
        skill: "apply",
        prompt: "Pemproses mahu membaca nilai `25` yang disimpan dalam ingatan utama. Padankan setiap keperluan dengan bahagian sistem bas yang terlibat.",
        pairs: [
          { id: "p1", left: "Memberitahu lokasi nilai itu disimpan", right: "Bas alamat", misconception: "mc-f5-1a-system-bus" },
          { id: "p2", left: "Menghantar isyarat supaya ingatan bekerja", right: "Bas kawalan", misconception: "mc-f5-1a-system-bus" },
          { id: "p3", left: "Memindahkan nilai `25` ke pemproses", right: "Bas data", misconception: "mc-f5-1a-system-bus" },
          { id: "p4", left: "Nama bagi ketiga-tiga bas ini bersama-sama", right: "Bas luaran", misconception: "mc-f5-1a-system-bus" },
        ],
        explanation: "Alamat menunjukkan tempat, isyarat kawalan mengawal kerja, dan data ialah nilai yang dipindahkan. Ketiga-tiganya ialah jenis bas luaran.",
      },
      {
        id: "f5-1.2.2-q14",
        kind: "mcq",
        skill: "apply",
        prompt: "Satu arahan memerlukan satu kitaran mesin. Berapakah arahan yang dapat dilaksanakan dalam **satu saat** oleh pemproses `250 MHz`?",
        options: [
          { id: "a", text: "250 ribu arahan", misconception: "mc-f5-1a-clock-speed" },
          { id: "b", text: "250 arahan sahaja", misconception: "mc-f5-1a-clock-speed" },
          { id: "c", text: "250 bilion arahan", misconception: "mc-f5-1a-clock-speed" },
          { id: "d", text: "250 juta arahan" },
        ],
        answer: "d",
        explanation: "250 MHz bermaksud 250,000,000 kitaran sesaat. Jika satu arahan mengambil satu kitaran, pemproses itu melaksanakan 250 juta arahan dalam satu saat.",
      },
      {
        id: "f5-1.2.2-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Empat komputer hanya berbeza dari segi kelajuan jam pemproses. Komputer manakah yang **paling laju**?",
        options: [
          { id: "a", text: "Komputer dengan jam 2.1 GHz" },
          { id: "b", text: "Komputer dengan jam 1,900 MHz", misconception: "mc-f5-1a-clock-speed" },
          { id: "c", text: "Komputer dengan jam 950 MHz", misconception: "mc-f5-1a-clock-speed" },
          { id: "d", text: "Komputer dengan jam 1.8 GHz", misconception: "mc-f5-1a-clock-speed" },
        ],
        answer: "a",
        explanation: "Tukar kepada unit yang sama dahulu: 2.1 GHz = 2,100 MHz dan 1.8 GHz = 1,800 MHz. Nilai hertz yang paling tinggi bermaksud komputer yang paling laju.",
      },
      {
        id: "f5-1.2.2-q16",
        kind: "match",
        skill: "analyse",
        prompt: "Bayangkan satu daftar CPU rosak. Padankan setiap masalah dengan daftar yang rosak itu.",
        pairs: [
          { id: "p1", left: "Pemproses tidak tahu alamat arahan seterusnya", right: "PC", misconception: "mc-f5-1a-register-roles" },
          { id: "p2", left: "Hasil tambah ALU tidak dapat disimpan", right: "ACC", misconception: "mc-f5-1a-register-roles" },
          { id: "p3", left: "Tiada arahan terkini untuk dinyahkod oleh unit kawalan", right: "IR", misconception: "mc-f5-1a-register-roles" },
          { id: "p4", left: "Data yang dibaca dari ingatan tidak dapat dipegang", right: "MDR", misconception: "mc-f5-1a-register-roles" },
        ],
        explanation: "PC menunjuk alamat arahan seterusnya, ACC memegang input dan output ALU, IR memegang arahan terkini, dan MDR memegang data atau arahan yang dibaca dari ingatan.",
      },
    ],
  },

  // =========================================================================
  // 11. f5-1.2.3 — Perbezaan Pemproses Linear dan Pemproses Semasa
  // =========================================================================
  {
    id: "f5-1.2.3",
    code: "1.2.3",
    title: "Perbezaan Pemproses Linear dan Pemproses Semasa",
    titleMs: "Perbezaan Pemproses Linear dan Pemproses Semasa",
    game: "group-sort",
    objective:
      "Membandingkan pelaksanaan arahan secara berjujukan dalam pemproses linear dengan teknik talian paip (pipelining) bertindih dalam pemproses semasa serta peranan ingatan para (cache).",
    draw: 8,
    items: [
      {
        id: "f5-1.2.3-q01",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri-ciri berikut kepada kategori Pemprosesan Linear atau Pemprosesan Semasa.",
        buckets: [
          { id: "linear", label: "Pemprosesan Linear" },
          { id: "semasa", label: "Pemprosesan Semasa" },
        ],
        cards: [
          {
            id: "c1",
            text: "Juga dikenali sebagai pemprosesan bersiri yang memproses arahan secara berjujukan",
            bucket: "linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c2",
            text: "Juga dikenali sebagai pemprosesan tidak linear atau pemprosesan selari",
            bucket: "semasa",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c3",
            text: "Hanya boleh melakukan satu tugas pada satu masa dan sesuai untuk arahan ringkas sahaja",
            bucket: "linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c4",
            text: "Menggunakan teknik talian paip (pipelining) yang membenarkan fasa arahan bertindih (overlapping)",
            bucket: "semasa",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c5",
            text: "Boleh dikonfigurasikan untuk melaksanakan pelbagai tugas serentak (multitasking)",
            bucket: "semasa",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c6",
            text: "Kurang efektif dan lebih perlahan apabila memproses arahan yang panjang serta kompleks",
            bucket: "linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
        ],
        explanation: "Pemprosesan linear menyiapkan satu arahan sebelum memulakan arahan seterusnya. Pemprosesan semasa menindihkan fasa beberapa arahan, jadi komponen CPU kurang terbiar dan kerja siap lebih cepat.",
      },
      {
        id: "f5-1.2.3-q02",
        kind: "sort",
        skill: "trace",
        prompt:
          "Berdasarkan Rajah 1.2.7 dan Rajah 1.2.8 (3 arahan dengan fasa IF, ID, EX masing-masing 1 milisaat), asingkan fakta pemasaan berikut.",
        buckets: [
          { id: "rajah-linear", label: "Pelaksanaan Secara Linear (Rajah 1.2.7)" },
          { id: "rajah-paip", label: "Pelaksanaan Teknik Talian Paip (Rajah 1.2.8)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Jumlah masa menyelesaikan tiga arahan ialah 9 milisaat",
            bucket: "rajah-linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c2",
            text: "Jumlah masa menyelesaikan tiga arahan hanyalah 5 milisaat",
            bucket: "rajah-paip",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c3",
            text: "Fasa IF bagi Arahan 2 hanya bermula pada milisaat ke-4 selepas EX Arahan 1 tamat",
            bucket: "rajah-linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c4",
            text: "Pada milisaat ke-2, fasa ID Arahan 1 dan fasa IF Arahan 2 berlaku secara serentak",
            bucket: "rajah-paip",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c5",
            text: "Pada milisaat ke-3, tiga fasa berbeza (EX Arahan 1, ID Arahan 2, IF Arahan 3) bertindih serentak",
            bucket: "rajah-paip",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
        ],
        explanation: "Secara linear, 3 arahan × 3 fasa = 9 milisaat. Dengan talian paip, arahan pertama mengambil 3 milisaat dan setiap arahan berikutnya hanya menambah 1 milisaat, jadi 3 + 2 = 5 milisaat.",
      },
      {
        id: "f5-1.2.3-q03",
        kind: "sort",
        skill: "recall",
        prompt:
          "Asingkan ciri ingatan para (cache memory) berikut mengikut tahapnya berdasarkan ruangan Tahukah Anda.",
        buckets: [
          { id: "tahap1", label: "Ingatan Para Tahap 1 (L1 Cache)" },
          { id: "tahap23", label: "Ingatan Para Tahap 2 & Tahap 3 (L2 & L3 Cache)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Merupakan sebahagian daripada cip CPU itu sendiri pada tahap paling asas",
            bucket: "tahap1",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "c2",
            text: "Saiz kapasitinya sangat terhad iaitu antara 8 KB hingga 64 KB",
            bucket: "tahap1",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "c3",
            text: "Mempunyai kapasiti saiz yang lebih besar berbanding ingatan para Tahap 1",
            bucket: "tahap23",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "c4",
            text: "Semakin banyak tahap ini disediakan, semakin laju arahan komputer boleh dilaksanakan",
            bucket: "tahap23",
            misconception: "mc-f5-1a-cache-memory",
          },
        ],
        explanation: "Ingatan para yang paling dekat dengan teras CPU ialah yang paling laju tetapi paling kecil, iaitu L1. L2 dan L3 lebih besar dan menyimpan data yang tidak muat dalam L1, jadi CPU kurang perlu menunggu RAM.",
      },
      {
        id: "f5-1.2.3-q04",
        kind: "sort",
        skill: "apply",
        prompt:
          "Berdasarkan analogi Aktiviti 3 kedai dobi (mencuci, mengering dan melipat 6 guni pakaian), asingkan kaedah kerja berikut.",
        buckets: [
          { id: "kaedah-linear", label: "Kaedah Kerja Linear (Bersiri)" },
          { id: "kaedah-paip", label: "Kaedah Kerja Talian Paip (Pipelining)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menunggu Guni 1 siap dicuci, dikeringkan dan dilipat sepenuhnya sebelum mula mencuci Guni 2",
            bucket: "kaedah-linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c2",
            text: "Sebaik Guni 1 masuk ke mesin pengering, mesin basuh terus mencuci Guni 2 secara serentak",
            bucket: "kaedah-paip",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c3",
            text: "Mesin basuh dan pengering sering terbiar kosong menunggu proses lipatan tamat",
            bucket: "kaedah-linear",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c4",
            text: "Menjimatkan keseluruhan masa operasi kerana pencucian, pengeringan dan lipatan bertindih",
            bucket: "kaedah-paip",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
        ],
        explanation: "Tanya sama ada mesin menunggu atau terus bekerja. Dalam kaedah linear, mesin basuh terbiar sehingga satu guni siap sepenuhnya. Dalam talian paip, setiap mesin mengambil guni seterusnya sebaik sahaja ia kosong.",
      },
      {
        id: "f5-1.2.3-q05",
        kind: "sort",
        skill: "recall",
        prompt:
          "Padankan setiap singkatan fasa kitaran mesin dalam rajah pemprosesan dengan maksudnya.",
        buckets: [
          { id: "if", label: "Fasa IF" },
          { id: "id", label: "Fasa ID" },
          { id: "ex", label: "Fasa EX" },
        ],
        cards: [
          { id: "c1", text: "Capai arahan (Instruction Fetch)", bucket: "if" },
          { id: "c2", text: "Fasa pertama bagi setiap arahan dalam jadual talian paip", bucket: "if" },
          { id: "c3", text: "Nyahkod arahan (Instruction Decode)", bucket: "id" },
          { id: "c4", text: "Fasa pertengahan untuk menterjemah operasi arahan", bucket: "id" },
          { id: "c5", text: "Laksana arahan (Execute)", bucket: "ex" },
          { id: "c6", text: "Fasa ketiga yang menyelesaikan operasi arahan", bucket: "ex" },
        ],
        explanation: "Urutannya sentiasa IF, ID, EX. Arahan mesti dicapai dari ingatan dahulu, kemudian ditafsirkan maksudnya, barulah boleh dilaksanakan.",
      },
      {
        id: "f5-1.2.3-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah teknik talian paip (pipelining) dalam pemproses semasa mempercepatkan pelaksanaan arahan berbanding pemproses linear?",
        options: [
          {
            id: "a",
            text: "Dengan menghapuskan fasa Capai (IF) dan Nyahkod (ID) daripada kitaran mesin",
            misconception: "mc-f5-1a-fde-order",
          },
          {
            id: "b",
            text: "Dengan membahagikan pemprosesan kepada beberapa fasa supaya fasa arahan berlainan dilaksanakan secara bertindih",
          },
          {
            id: "c",
            text: "Dengan memproses satu arahan sahaja pada satu masa sehingga tamat sebelum memulakan arahan seterusnya dalam baris gilir",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "d",
            text: "Dengan memindahkan semua kerja pengiraan ALU kepada papan kekunci pengguna",
          },
        ],
        answer: "b",
        explanation:
          "Teknik talian paip (pipelining) membenarkan fasa pemprosesan beberapa arahan dilaksanakan secara bertindih dan serentak, sekali gus memendekkan jumlah masa pemprosesan.",
      },
      {
        id: "f5-1.2.3-q07",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Berdasarkan Rajah 1.2.8 (pelaksanaan 3 arahan menggunakan teknik talian paip dengan setiap fasa IF, ID, EX mengambil 1 milisaat), apakah yang berlaku pada milisaat ke-3?",
        options: [
          {
            id: "a",
            text: "Hanya fasa EX bagi Arahan pertama dilaksanakan secara tunggal",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "b",
            text: "Arahan 1 di fasa EX, Arahan 2 di fasa ID dan Arahan 3 di fasa IF secara serentak",
          },
          {
            id: "c",
            text: "Ketiga-tiga arahan telah selesai sepenuhnya pada akhir milisaat ke-2",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "d",
            text: "Arahan kedua baru memulakan fasa EX manakala Arahan pertama masih berada di fasa IF",
            misconception: "mc-f5-1a-fde-order",
          },
        ],
        answer: "b",
        explanation:
          "Pada milisaat ke-3 dalam jadual talian paip: Arahan 1 menjalankan EX (ms 3), Arahan 2 menjalankan ID (ms 3), dan Arahan 3 memulakan IF (ms 3) secara bertindih.",
      },
      {
        id: "f5-1.2.3-q08",
        kind: "mcq",
        skill: "apply",
        prompt:
          "Sekiranya setiap fasa (IF, ID, EX) mengambil masa `1 milisaat`, berapakah penjimatan masa menggunakan pemproses semasa (talian paip) berbanding pemproses linear untuk menyelesaikan **3 arahan**?",
        options: [
          { id: "a", text: "Jimat 4 milisaat (5 milisaat berbanding 9 milisaat)" },
          {
            id: "b",
            text: "Tiada penjimatan masa (kedua-duanya 9 milisaat)",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "c",
            text: "Jimat 6 milisaat (3 milisaat berbanding 9 milisaat)",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          { id: "d", text: "Jimat 1 milisaat (8 milisaat berbanding 9 milisaat)" },
        ],
        answer: "a",
        explanation:
          "Pemproses linear memerlukan 9 milisaat untuk 3 arahan, manakala teknik talian paip hanya memerlukan 5 milisaat — menjimatkan 4 milisaat.",
      },
      {
        id: "f5-1.2.3-q09",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Apakah fungsi utama ingatan para (cache) yang terdapat di dalam CPU?",
        options: [
          {
            id: "a",
            text: "Tempat simpanan sementara yang kecil di dalam CPU bagi arahan dan data yang CPU akan gunakan semula",
          },
          {
            id: "b",
            text: "Ingatan utama (RAM) pada papan induk yang menyimpan seluruh atur cara dan data semasa komputer dihidupkan",
          },
          {
            id: "c",
            text: "Peranti cip yang menjana denyutan elektronik dalam unit hertz",
            misconception: "mc-f5-1a-clock-speed",
          },
          {
            id: "d",
            text: "Penterjemah yang menukarkan bahasa himpunan kepada kod mesin",
            misconception: "mc-f5-1a-translator-types",
          },
        ],
        answer: "a",
        explanation:
          "Ingatan para (cache) ialah memori kecil berkelajuan tinggi dalam CPU yang menyimpan sementara arahan dan data yang kerap digunakan semula oleh CPU.",
      },
      {
        id: "f5-1.2.3-q17",
        kind: "mcq",
        skill: "recall",
        prompt: "Di manakah teknik talian paip (pipelining) digunakan?",
        options: [
          { id: "a", text: "Dalam pemproses semasa, untuk memproses arahan secara bertindih" },
          { id: "b", text: "Dalam cakera keras, untuk menyalin fail dengan lebih cepat" },
          { id: "c", text: "Dalam ingatan utama, untuk menambah ruang simpanan" },
          { id: "d", text: "Dalam pemproses linear, untuk memproses arahan satu demi satu", misconception: "mc-f5-1a-linear-vs-pipelining" },
        ],
        answer: "a",
        explanation: "Talian paip membahagikan pemprosesan kepada beberapa fasa supaya arahan dapat bertindih. Pemproses linear pula menyelesaikan satu arahan sebelum memulakan arahan seterusnya.",
      },
      {
        id: "f5-1.2.3-q11",
        kind: "sort",
        skill: "apply",
        prompt: "Pilih jenis pemproses yang sesuai dengan setiap keadaan.",
        buckets: [
          { id: "b1", label: "Pemproses linear" },
          { id: "b2", label: "Pemproses semasa" },
        ],
        cards: [
          { id: "c1", text: "Arahan ringkas dilaksanakan satu demi satu", bucket: "b1", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c2", text: "Satu tugas sahaja dilakukan pada satu masa", bucket: "b1" },
          { id: "c3", text: "Memainkan muzik sambil memuat turun fail dan mencetak", bucket: "b2" },
          { id: "c4", text: "Arahan yang panjang dan kompleks perlu disiapkan dengan cepat", bucket: "b2", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c5", text: "Beberapa arahan dilaksanakan serentak dengan teknik talian paip", bucket: "b2", misconception: "mc-f5-1a-linear-vs-pipelining" },
        ],
        explanation: "Pemproses linear menyiapkan satu tugas dahulu sebelum memulakan yang lain. Pemproses semasa boleh melakukan pelbagai tugas pada satu masa (multitasking).",
      },
      {
        id: "f5-1.2.3-q12",
        kind: "sort",
        skill: "trace",
        prompt: "Lima arahan diproses dengan teknik talian paip. Setiap fasa mengambil 1 milisaat dan satu arahan baharu bermula pada setiap milisaat. Tentukan keadaan setiap arahan pada **milisaat ke-5**.",
        buckets: [
          { id: "b1", label: "Sudah selesai" },
          { id: "b2", label: "Fasa EX (laksana)" },
          { id: "b3", label: "Fasa ID (nyahkod)" },
          { id: "b4", label: "Fasa IF (capai)" },
        ],
        cards: [
          { id: "c1", text: "Arahan 1", bucket: "b1" },
          { id: "c2", text: "Arahan 2", bucket: "b1" },
          { id: "c3", text: "Arahan 3", bucket: "b2", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c4", text: "Arahan 4", bucket: "b3", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c5", text: "Arahan 5", bucket: "b4", misconception: "mc-f5-1a-linear-vs-pipelining" },
        ],
        explanation: "Arahan ke-k memulakan IF pada milisaat ke-k, ID pada milisaat berikutnya dan EX selepas itu. Pada milisaat ke-5, Arahan 3, 4 dan 5 sedang diproses serentak dalam fasa yang berbeza.",
      },
      {
        id: "f5-1.2.3-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Setiap fasa IF, ID dan EX mengambil 1 milisaat. Berapakah masa untuk menyelesaikan **5 arahan** secara linear dan secara talian paip?",
        options: [
          { id: "a", text: "Linear 15 milisaat, talian paip 5 milisaat", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "b", text: "Linear 7 milisaat, talian paip 15 milisaat", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c", text: "Linear 8 milisaat, talian paip 7 milisaat" },
          { id: "d", text: "Linear 15 milisaat, talian paip 7 milisaat" },
        ],
        answer: "d",
        explanation: "Secara linear, 5 arahan × 3 fasa = 15 milisaat. Dengan talian paip, arahan pertama mengambil 3 milisaat dan setiap arahan berikutnya siap 1 milisaat kemudian: 3 + 4 = 7 milisaat.",
      },
      {
        id: "f5-1.2.3-q14",
        kind: "mcq",
        skill: "understand",
        prompt: "CPU perlu menggunakan arahan yang sama berulang kali. Di manakah arahan itu disimpan sementara supaya mudah digunakan semula oleh CPU?",
        options: [
          { id: "a", text: "Cakera keras (hard disk)", misconception: "mc-f5-1a-cache-memory" },
          { id: "b", text: "Ingatan para (cache)" },
          { id: "c", text: "Bas alamat (address bus)" },
          { id: "d", text: "Peranti output" },
        ],
        answer: "b",
        explanation: "Ingatan para ialah memori kecil di dalam CPU. Arahan dan data yang akan digunakan semula disimpan di situ, jadi CPU tidak perlu mencarinya jauh.",
      },
      {
        id: "f5-1.2.3-q15",
        kind: "mcq",
        skill: "recall",
        prompt: "Pasangan nama manakah yang **betul**?",
        options: [
          { id: "a", text: "Linear = selari; semasa = bersiri", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "b", text: "Linear = tidak linear; semasa = bersiri", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c", text: "Linear = bersiri; semasa = selari" },
          { id: "d", text: "Linear = bertindih; semasa = berjujukan", misconception: "mc-f5-1a-linear-vs-pipelining" },
        ],
        answer: "c",
        explanation: "Bersiri bermaksud satu demi satu, sesuai dengan pemprosesan linear. Selari bermaksud serentak, sesuai dengan pemprosesan semasa.",
      },
      {
        id: "f5-1.2.3-q16",
        kind: "sort",
        skill: "analyse",
        prompt: "Tentukan sama ada setiap pernyataan tentang teknik talian paip (pipelining) adalah betul atau salah.",
        buckets: [
          { id: "b1", label: "Betul" },
          { id: "b2", label: "Salah" },
        ],
        cards: [
          { id: "c1", text: "Fasa bagi arahan yang berlainan boleh bertindih", bucket: "b1", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c2", text: "Pemprosesan dibahagikan kepada beberapa fasa", bucket: "b1" },
          { id: "c3", text: "Teknik ini digunakan dalam pemproses Intel Core", bucket: "b1" },
          { id: "c4", text: "Arahan kedua mesti menunggu arahan pertama siap sepenuhnya", bucket: "b2", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { id: "c5", text: "Setiap arahan melangkau fasa nyahkod untuk menjimatkan masa", bucket: "b2" },
        ],
        explanation: "Talian paip menjimatkan masa kerana fasa dilaksanakan serentak, bukan kerana ada fasa yang dibuang. Setiap arahan masih melalui capai, nyahkod dan laksana.",
      },
      {
        id: "f5-1.2.3-q18",
        kind: "input",
        skill: "apply",
        prompt: "Setiap arahan melalui 3 fasa (IF, ID, EX) dan setiap fasa mengambil 1 milisaat. Dengan teknik **talian paip**, berapakah milisaat diperlukan untuk menyelesaikan **4 arahan**?",
        inputMode: "numeric",
        accept: ["6"],
        explanation: "Arahan pertama siap dalam 3 milisaat. Setiap arahan seterusnya siap 1 milisaat kemudian: 3 + 1 + 1 + 1 = 6. Pemproses linear memerlukan 4 × 3 = 12 milisaat.",
      },
    ],
  },

  // =========================================================================
  // 12. f5-1.2.4 — Penterjemah Pelbagai Aras Bahasa Pengaturcaraan
  // =========================================================================
  {
    id: "f5-1.2.4",
    code: "1.2.4",
    title: "Penterjemah Pelbagai Aras Bahasa Pengaturcaraan",
    titleMs: "Penterjemah Pelbagai Aras Bahasa Pengaturcaraan",
    game: "group-sort",
    objective:
      "Mengelaskan bahasa pengaturcaraan mengikut aras (aras tinggi berasaskan objek/berstruktur vs aras rendah bahasa himpunan/bahasa mesin) serta membezakan peranan Assembler, Pengkompil dan Pentafsir.",
    draw: 8,
    items: [
      {
        id: "f5-1.2.4-q01",
        kind: "sort",
        skill: "recall",
        prompt:
          "Kelaskan bahasa pengaturcaraan berikut mengikut kategori Bahasa Aras Tinggi atau Bahasa Aras Rendah berdasarkan Rajah 1.2.10.",
        buckets: [
          { id: "objek", label: "Aras Tinggi: Berasaskan Objek & Visual" },
          { id: "struktur", label: "Aras Tinggi: Bahasa Berstruktur" },
          { id: "rendah", label: "Bahasa Aras Rendah" },
        ],
        cards: [
          { id: "c1", text: "Java dan Visual Basic", bucket: "objek" },
          { id: "c2", text: "Python dan PHP", bucket: "objek" },
          { id: "c3", text: "C dan PASCAL", bucket: "struktur" },
          { id: "c4", text: "COBOL dan FORTRAN", bucket: "struktur" },
          { id: "c5", text: "Bahasa Himpunan (Assembly language)", bucket: "rendah" },
          { id: "c6", text: "Bahasa Mesin (jujukan digit perduaan 0 dan 1)", bucket: "rendah" },
        ],
        explanation: "Bahasa aras rendah hampir dengan perkakasan, iaitu bahasa mesin dan bahasa himpunan. Yang lain ialah aras tinggi. Bahasa berstruktur menyusun atur cara dalam prosedur, manakala bahasa berasaskan objek menyusunnya dalam objek.",
      },
      {
        id: "f5-1.2.4-q02",
        kind: "sort",
        skill: "recall",
        prompt:
          "Berdasarkan Jadual 1.2.5, asingkan setiap bahasa pengaturcaraan aras tinggi berikut mengikut jenis penterjemah yang digunakannya.",
        buckets: [
          { id: "kompil", label: "Pengkompil (Compiler) Sahaja" },
          { id: "tafsir", label: "Pentafsir (Interpreter) Sahaja" },
          { id: "kedua", label: "Pengkompil DAN Pentafsir" },
        ],
        cards: [
          {
            id: "c1",
            text: "C dan C++",
            bucket: "kompil",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c2",
            text: "COBOL",
            bucket: "kompil",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c3",
            text: "Python dan Ruby",
            bucket: "tafsir",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c4",
            text: "Perl dan PHP",
            bucket: "tafsir",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c5",
            text: "Java",
            bucket: "kedua",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c6",
            text: "Visual Basic dan C#",
            bucket: "kedua",
            misconception: "mc-f5-1a-translator-types",
          },
        ],
        explanation: "Pengkompil (Compiler) Sahaja merangkumi C dan C++ serta COBOL; manakala Pentafsir (Interpreter) Sahaja merangkumi Python dan Ruby serta Perl dan PHP; manakala Pengkompil DAN Pentafsir merangkumi Java serta Visual Basic dan C#.",
      },
      {
        id: "f5-1.2.4-q03",
        kind: "sort",
        skill: "understand",
        prompt:
          "Asingkan ciri operasi berikut kepada penterjemah Assembler, Pengkompil (Compiler) atau Pentafsir (Interpreter).",
        buckets: [
          { id: "assembler", label: "Assembler (Penghimpun)" },
          { id: "compiler", label: "Pengkompil (Compiler)" },
          { id: "interpreter", label: "Pentafsir (Interpreter)" },
        ],
        cards: [
          {
            id: "c1",
            text: "Menterjemahkan simbol arahan bahasa himpunan seperti LOAD, ADD dan STORE kepada bahasa mesin",
            bucket: "assembler",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c2",
            text: "Menukarkan seluruh kod sumber atur cara aras tinggi kepada kod mesin sekaligus sebelum dilaksanakan",
            bucket: "compiler",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c3",
            text: "Menukarkan kod sumber aras tinggi mengikut baris demi baris (satu baris pada satu masa)",
            bucket: "interpreter",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c4",
            text: "Lebih interaktif semasa ujian baris arahan berbanding pengkompilan penuh",
            bucket: "interpreter",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "c5",
            text: "Contoh perisiannya termasuk DEV C++, Microsoft Visual C dan Turbo C",
            bucket: "compiler",
            misconception: "mc-f5-1a-translator-types",
          },
        ],
        explanation: "Assembler hanya untuk bahasa himpunan. Bagi bahasa aras tinggi, pengkompil menterjemah semua kod dahulu sebelum atur cara berjalan, manakala pentafsir menterjemah dan melaksanakan sebaris demi sebaris, jadi ralat terus kelihatan.",
      },
      {
        id: "f5-1.2.4-q04",
        kind: "sort",
        skill: "recall",
        prompt:
          "Kelaskan simbol arahan bahasa himpunan (Jadual 1.2.4) berikut mengikut kategori operasinya.",
        buckets: [
          { id: "aritmetik", label: "Operasi Aritmetik" },
          { id: "logik", label: "Fungsi Logik Boolean" },
          { id: "ingatan", label: "Capaian & Simpanan Ingatan" },
        ],
        cards: [
          {
            id: "c1",
            text: "ADD dan SUB (Tambah dan Tolak)",
            bucket: "aritmetik",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c2",
            text: "MUL / MPY dan DIV (Darab dan Bahagi)",
            bucket: "aritmetik",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c3",
            text: "OR, NOT dan AND",
            bucket: "logik",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c4",
            text: "LOAD (Mencapai data dari ingatan)",
            bucket: "ingatan",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c5",
            text: "STORE (Menyimpan hasil ke ingatan)",
            bucket: "ingatan",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
        ],
        explanation: "ADD, SUB, MUL dan DIV mengira nombor. AND, OR dan NOT memberi jawapan benar atau palsu. LOAD dan STORE tidak mengira apa-apa; kedua-duanya hanya memindahkan data antara ingatan dan daftar.",
      },
      {
        id: "f5-1.2.4-q05",
        kind: "sort",
        skill: "analyse",
        prompt:
          "Bandingkan ciri Bahasa Pengaturcaraan Aras Tinggi dengan Bahasa Pengaturcaraan Aras Rendah.",
        buckets: [
          { id: "tinggi", label: "Bahasa Pengaturcaraan Aras Tinggi" },
          { id: "rendah", label: "Bahasa Pengaturcaraan Aras Rendah" },
        ],
        cards: [
          {
            id: "c1",
            text: "Pernyataan hampir sama dengan bahasa tabii manusia dan mudah dipelajari",
            bucket: "tinggi",
          },
          {
            id: "c2",
            text: "Mempunyai kemudahalihan (portability) yang baik serta menyokong guna semula perisian",
            bucket: "tinggi",
          },
          {
            id: "c3",
            text: "Pengatur cara tidak perlu memahami seni bina perkakasan dan set kod perduaan CPU",
            bucket: "tinggi",
          },
          {
            id: "c4",
            text: "Pengatur cara wajib memahami seni bina pemproses serta fungsi perkakasan secara mendalam",
            bucket: "rendah",
          },
          {
            id: "c5",
            text: "Bentuk pernyataan kod mesinnya bergantung pada jenis komputer tertentu",
            bucket: "rendah",
          },
        ],
        explanation: "Bahasa aras tinggi direka untuk manusia, jadi mudah dibaca dan boleh digunakan pada pelbagai komputer. Bahasa aras rendah direka mengikut pemproses, jadi pengatur cara mesti tahu perkakasannya dan kod itu terikat pada jenis komputer tertentu.",
      },
      {
        id: "f5-1.2.4-q06",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Mengapakah atur cara yang ditulis dalam bahasa pengaturcaraan aras tinggi atau bahasa himpunan mesti melalui perisian penterjemah?",
        options: [
          {
            id: "a",
            text: "Kerana komputer hanya memahami arahan dalam bentuk bahasa mesin (jujukan digit perduaan 0 dan 1)",
          },
          {
            id: "b",
            text: "Kerana penterjemah diperlukan untuk menyulitkan kod sumber menggunakan Caesar Cipher",
            misconception: "mc-f5-1a-plaintext-vs-ciphertext",
          },
          {
            id: "c",
            text: "Kerana ingatan utama RAM hanya boleh menyimpan teks bahasa Melayu",
          },
          {
            id: "d",
            text: "Kerana pengatur cara dilarang menggunakan papan kekunci tanpa pengkompil",
          },
        ],
        answer: "a",
        explanation:
          "Manusia menulis atur cara dalam bahasa yang mudah difahami, manakala pemproses komputer hanya memahami kod mesin perduaan (0 dan 1). Penterjemah menghubungkan kedua-duanya.",
      },
      {
        id: "f5-1.2.4-q07",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Bagaimanakah bahasa pengaturcaraan Java diterjemahkan sehingga dapat dilaksanakan oleh pemproses?",
        options: [
          {
            id: "a",
            text: "Diterjemahkan terus oleh Assembler kepada bahasa himpunan tanpa pengkompil",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "b",
            text: "javac mengkompil kod sumber ke bytecode, kemudian pentafsir Java mentafsirnya baris demi baris kepada kod mesin",
          },
          {
            id: "c",
            text: "Hanya ditafsir baris demi baris oleh pentafsir Java tanpa pernah menghasilkan sebarang bytecode dalam JVM",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "d",
            text: "Tidak memerlukan penterjemah kerana kod sumber Java sudah ditulis dalam digit perduaan 0 dan 1 yang difahami CPU",
            misconception: "mc-f5-1a-translator-types",
          },
        ],
        answer: "b",
        explanation:
          "Rajah 1.2.11 menerangkan bahawa Java menggunakan kedua-dua pengkompil dan pentafsir: javac mengkompil atur cara ke bytecode dalam JVM, kemudian pentafsir Java menukar bytecode baris demi baris kepada kod mesin.",
      },
      {
        id: "f5-1.2.4-q08",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Dalam bahasa himpunan (assembly language), apakah maksud simbol arahan `LOAD` dan `STORE`?",
        options: [
          {
            id: "a",
            text: "LOAD mencapai data dari ingatan, manakala STORE menyimpan hasil ke ingatan",
          },
          {
            id: "b",
            text: "LOAD menyimpan hasil ke ingatan, manakala STORE mencapai data dari ingatan",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c",
            text: "LOAD menambah dua nombor, manakala STORE mendarab dua nombor",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "d",
            text: "LOAD mengkompil atur cara, manakala STORE mentafsir bytecode",
            misconception: "mc-f5-1a-translator-types",
          },
        ],
        answer: "a",
        explanation:
          "Jadual 1.2.4 menetapkan LOAD bermaksud mencapai data dari ingatan (contohnya ke dalam daftar ACC), manakala STORE bermaksud menyimpan hasil pemprosesan kembali ke ingatan.",
      },
      {
        id: "f5-1.2.4-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Perhatikan set arahan bahasa himpunan daripada Contoh 3 buku teks di bawah. Apakah ungkapan matematik yang dilaksanakan oleh atur cara ini?",
        code: "LOAD nombor1\nMUL nombor2\nSTORE jumlah",
        options: [
          {
            id: "a",
            text: "jumlah = nombor1 + nombor2",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          { id: "b", text: "jumlah = nombor1 × nombor2" },
          {
            id: "c",
            text: "jumlah = nombor1 ÷ nombor2",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "d",
            text: "nombor1 = jumlah − nombor2",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
        ],
        answer: "b",
        explanation:
          "LOAD nombor1 memuatkan nombor1 ke ACC, MUL nombor2 mendarab kandungan ACC dengan nombor2, dan STORE jumlah menyimpan hasil darab tersebut ke ingatan jumlah.",
      },
      {
        id: "f5-1.2.4-q10",
        kind: "mcq",
        skill: "recall",
        prompt:
          "Antara yang berikut, yang manakah BUKAN kebaikan menggunakan bahasa pengaturcaraan aras tinggi?",
        options: [
          { id: "a", text: "Kemudahalihan (portability) atur cara yang lebih baik antara komputer" },
          { id: "b", text: "Mempunyai banyak jenis data serta kemudahan pengurusan memori" },
          { id: "c", text: "Sokongan yang lebih baik dari aspek penyelenggaraan dan guna semula perisian" },
          {
            id: "d",
            text: "Boleh dilaksanakan terus oleh ALU tanpa memerlukan pengkompil atau pentafsir",
          },
        ],
        answer: "d",
        explanation:
          "Bahasa aras tinggi tetap memerlukan penterjemah (pengkompil atau pentafsir) untuk menukarkan kod sumber kepada kod mesin sebelum boleh diproses oleh CPU.",
      },
      {
        id: "f5-1.2.4-q11",
        kind: "mcq",
        skill: "recall",
        prompt: "Apakah maksud **bahasa pengaturcaraan aras rendah**?",
        options: [
          { id: "a", text: "Pernyataan yang hampir sama dengan bahasa tabii manusia dan mudah dipelajari" },
          { id: "b", text: "Perisian yang menukar kod sumber kepada kod mesin mengikut baris demi baris", misconception: "mc-f5-1a-translator-types" },
          { id: "c", text: "Bahasa berasaskan objek seperti JAVA, Visual Basic dan Python" },
          { id: "d", text: "Pernyataan untuk membina arahan komputer dalam bentuk simbol yang ringkas" },
        ],
        answer: "d",
        explanation: "Aras rendah bermaksud dekat dengan mesin. Contohnya, bahasa himpunan menggunakan simbol ringkas seperti ADD dan LOAD. Bahasa yang dekat dengan pertuturan manusia ialah aras tinggi.",
      },
      {
        id: "f5-1.2.4-q12",
        kind: "sort",
        skill: "analyse",
        prompt: "Kelaskan setiap baris kod kepada jenis bahasa pengaturcaraannya.",
        buckets: [
          { id: "b1", label: "Bahasa aras tinggi" },
          { id: "b2", label: "Bahasa himpunan" },
          { id: "b3", label: "Bahasa mesin" },
        ],
        cards: [
          { id: "c1", text: "`jumlah = harga * kuantiti;`", bucket: "b1" },
          { id: "c2", text: "`printf(\"%d\", jumlah);`", bucket: "b1" },
          { id: "c3", text: "`LOAD harga`", bucket: "b2", misconception: "mc-f5-1a-assembly-mnemonics" },
          { id: "c4", text: "`MUL kuantiti`", bucket: "b2", misconception: "mc-f5-1a-assembly-mnemonics" },
          { id: "c5", text: "`0010 00001100`", bucket: "b3" },
          { id: "c6", text: "`0100 00001000`", bucket: "b3" },
        ],
        explanation: "Lihat bentuk pernyataannya: ayat atau rumus yang mudah dibaca ialah aras tinggi, simbol ringkas seperti LOAD dan MUL ialah bahasa himpunan, dan digit 0 dan 1 sahaja ialah bahasa mesin.",
      },
      {
        id: "f5-1.2.4-q13",
        kind: "sort",
        skill: "understand",
        prompt: "Java diterjemahkan dalam dua peringkat. Letakkan setiap pernyataan pada peringkat yang betul.",
        buckets: [
          { id: "b1", label: "Dikompil" },
          { id: "b2", label: "Ditafsir" },
        ],
        cards: [
          { id: "c1", text: "Dilakukan oleh javac", bucket: "b1", misconception: "mc-f5-1a-translator-types" },
          { id: "c2", text: "Menghasilkan bytecode", bucket: "b1", misconception: "mc-f5-1a-translator-types" },
          { id: "c3", text: "Bermula dengan kod sumber Java", bucket: "b1" },
          { id: "c4", text: "Membaca bytecode baris demi baris", bucket: "b2", misconception: "mc-f5-1a-translator-types" },
          { id: "c5", text: "Menghasilkan kod mesin untuk pemproses", bucket: "b2", misconception: "mc-f5-1a-translator-types" },
        ],
        explanation: "Pengkompil javac menukar kod sumber kepada bytecode. Kemudian, pentafsir membaca bytecode baris demi baris dan menukarnya kepada kod mesin.",
      },
      {
        id: "f5-1.2.4-q14",
        kind: "mcq",
        skill: "trace",
        prompt: "Diberi `harga = 50`, `diskaun = 8` dan `kuantiti = 3`. Apakah nilai `jumlah` selepas atur cara bahasa himpunan ini dilaksanakan?",
        code: "LOAD harga\nSUB diskaun\nMUL kuantiti\nSTORE jumlah",
        options: [
          { id: "a", text: "`126`" },
          { id: "b", text: "`26`" },
          { id: "c", text: "`150`" },
          { id: "d", text: "`42`" },
        ],
        answer: "a",
        explanation: "ACC bermula dengan 50, menjadi 50 - 8 = 42, kemudian 42 × 3 = 126. `STORE jumlah` menyimpan 126 ke ingatan.",
      },
      {
        id: "f5-1.2.4-q15",
        kind: "mcq",
        skill: "understand",
        prompt: "Pengatur cara manakah yang **perlu** memahami seni bina pemproses dan fungsi perkakasan komputer?",
        options: [
          { id: "a", text: "Suresh, yang membina laman web sekolah menggunakan bahasa PHP dan JavaScript" },
          { id: "b", text: "Li Na, yang menulis permainan teka-teki ringkas menggunakan Python di rumah" },
          { id: "c", text: "Nadia, yang menulis atur cara perkakasan khas dalam bahasa himpunan" },
          { id: "d", text: "Danial, yang mengira gaji pekerja menggunakan atur cara COBOL" },
        ],
        answer: "c",
        explanation: "Bahasa himpunan bekerja rapat dengan pemproses, jadi pengatur caranya mesti memahami perkakasan. Bahasa aras tinggi mengurus hal itu bagi pihak pengatur cara.",
      },
      {
        id: "f5-1.2.4-q16",
        kind: "mcq",
        skill: "analyse",
        prompt: "Sebuah atur cara mempunyai 10 baris. Penterjemahnya menukar baris 1 kepada kod mesin, melaksanakannya, dan barulah menukar baris 2. Apakah jenis penterjemah itu?",
        options: [
          { id: "a", text: "Pengkompil", misconception: "mc-f5-1a-translator-types" },
          { id: "b", text: "Pentafsir" },
          { id: "c", text: "Assembler", misconception: "mc-f5-1a-translator-types" },
          { id: "d", text: "Penyulitan" },
        ],
        answer: "b",
        explanation: "Pentafsir menterjemah satu baris dalam satu masa. Pengkompil menukar kesemua 10 baris dahulu sebelum atur cara dilaksanakan.",
      },
      {
        id: "f5-1.2.4-q17",
        kind: "match",
        skill: "understand",
        prompt: "Padankan setiap penterjemah dengan cara kerjanya.",
        pairs: [
          { id: "p1", left: "Penghimpun (Assembler)", right: "Menterjemahkan bahasa himpunan kepada bahasa mesin" },
          { id: "p2", left: "Pengkompil (Compiler)", right: "Menterjemahkan seluruh kod aras tinggi sebelum dilaksanakan" },
          { id: "p3", left: "Pentafsir (Interpreter)", right: "Menterjemahkan dan melaksanakan kod baris demi baris" },
        ],
        explanation: "Komputer hanya memahami bahasa mesin, jadi kod perlu diterjemahkan. Pengkompil bekerja pada seluruh kod, pentafsir pada satu baris setiap kali.",
      },
    ],
  },

  // =========================================================================
  // 13. f5-1.2.5 — Merumuskan Pelaksanaan Atur Cara dalam Sebuah Pemproses
  // =========================================================================
  {
    id: "f5-1.2.5",
    code: "1.2.5",
    title: "Merumuskan Pelaksanaan Atur Cara dalam Sebuah Pemproses",
    titleMs: "Merumuskan Pelaksanaan Atur Cara dalam Sebuah Pemproses",
    game: "parsons",
    objective:
      "Merumuskan aliran lengkap pelaksanaan atur cara daripada kod sumber melalui penterjemah, RAM, bas data, daftar dan kitaran FDE dalam CPU sehingga menghasilkan output, serta menyusun arahan bahasa himpunan.",
    draw: 8,
    items: [
      {
        id: "f5-1.2.5-q01",
        kind: "order",
        skill: "understand",
        prompt:
          "Susun aliran lengkap pelaksanaan atur cara C daripada kemasukan kod sumber sehingga output dipaparkan pada skrin komputer.",
        steps: [
          {
            id: "s1",
            text: "Data dan arahan dalam bahasa pengaturcaraan dimasukkan sebagai input kepada sistem komputer.",
          },
          {
            id: "s2",
            text: "Pengkompil atau pentafsir menterjemahkan data dan arahan tersebut kepada bentuk bahasa mesin.",
          },
          {
            id: "s3",
            text: "Kod mesin dan data dihantar untuk disimpan sementara di dalam ingatan utama (RAM).",
          },
          {
            id: "s4",
            text: "Unit Kawalan memberi isyarat mencapai data dan arahan melalui bas data ke daftar CPU untuk melalui kitaran Capai-Nyahkod-Laksana.",
          },
          {
            id: "s5",
            text: "Hasil pemprosesan dihantar semula ke ingatan utama melalui bas data untuk dipaparkan pada peranti output (skrin komputer).",
          },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation:
          "Aliran pelaksanaan atur cara C: Input kod sumber → Dikompil/ditafsir ke kod mesin → Disimpan sementara di RAM → Melalui kitaran FDE di CPU (Unit Kawalan, Daftar, ALU) → Kembali ke RAM → Dipapar pada output.",
      },
      {
        id: "f5-1.2.5-q02",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun baris arahan bahasa himpunan (Contoh 5 buku teks) untuk menyelesaikan persamaan linear `Y = M * X + C`.",
        steps: [
          {
            id: "s1",
            text: "MOVE Y, M   ; Gerakkan nilai M ke dalam daftar Y",
          },
          {
            id: "s2",
            text: "MUL Y, X    ; Darab nilai M dalam daftar Y dengan nilai X",
          },
          {
            id: "s3",
            text: "ADD Y, C    ; Tambah hasil darab M * X dalam daftar Y dengan nilai C",
          },
          {
            id: "s4",
            text: "STORE Y     ; Simpan hasil akhir Y ke dalam ingatan utama",
          },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation:
          "Mengikut tertib operasi matematik, pendaraban M * X dilakukan dahulu selepas memuatkan M ke Y, diikuti penambahan C, dan akhirnya disimpan ke ingatan dengan STORE Y.",
      },
      {
        id: "f5-1.2.5-q03",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun arahan bahasa himpunan berikut supaya dapat mengira persamaan `F = A - (B / C)` dengan betul menggunakan lokasi simpanan sementara `T`.",
        steps: [
          {
            id: "s1",
            text: "LOAD B      ; Capai nilai B dari ingatan ke dalam daftar ACC",
          },
          {
            id: "s2",
            text: "DIV C       ; Bahagi kandungan ACC dengan nilai C untuk mendapatkan B / C",
          },
          {
            id: "s3",
            text: "STORE T     ; Simpan hasil bahagi sementara ke lokasi ingatan T",
          },
          {
            id: "s4",
            text: "LOAD A      ; Capai nilai A dari ingatan ke dalam daftar ACC",
          },
          {
            id: "s5",
            text: "SUB T       ; Tolak nilai T daripada nilai A di dalam daftar ACC",
          },
          {
            id: "s6",
            text: "STORE F     ; Simpan hasil akhir F ke dalam ingatan utama",
          },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation:
          "Operasi bahagi B / C perlu diselesaikan dan disimpan di T terlebih dahulu sebelum nilai A dimuatkan ke ACC untuk menolak T (A - T) dan disimpan ke F.",
      },
      {
        id: "f5-1.2.5-q04",
        kind: "order",
        skill: "apply",
        prompt:
          "Susun arahan bahasa himpunan berikut untuk menyelesaikan persamaan `Y = A / (B + C)` menggunakan lokasi ingatan sementara `S`.",
        steps: [
          {
            id: "s1",
            text: "LOAD B      ; Capai nilai B dari ingatan ke dalam daftar ACC",
          },
          {
            id: "s2",
            text: "ADD C       ; Tambah nilai C kepada ACC untuk memperoleh hasil kurungan (B + C)",
          },
          {
            id: "s3",
            text: "STORE S     ; Simpan hasil tambah (B + C) sementara ke lokasi ingatan S",
          },
          {
            id: "s4",
            text: "LOAD A      ; Capai nilai pengangka A dari ingatan ke dalam daftar ACC",
          },
          {
            id: "s5",
            text: "DIV S       ; Bahagi nilai A di dalam ACC dengan nilai penyebut S",
          },
          {
            id: "s6",
            text: "STORE Y     ; Simpan hasil akhir Y ke dalam ingatan utama",
          },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation:
          "Ungkapan dalam kurungan (B + C) wajib dikira dan disimpan ke lokasi sementara S dahulu supaya A dapat dimuatkan ke ACC dan dibahagikan dengan S.",
      },
      {
        id: "f5-1.2.5-q05",
        kind: "order",
        skill: "trace",
        prompt:
          "Susun proses penterjemahan dan pelaksanaan dua peringkat bagi sebuah atur cara Java sehingga menghasilkan output.",
        steps: [
          {
            id: "s1",
            text: "Pengatur cara menulis kod sumber atur cara dalam bahasa aras tinggi Java.",
          },
          {
            id: "s2",
            text: "Pengkompil javac menukarkan kod sumber Java kepada bentuk bytecode di dalam ingatan JVM.",
          },
          {
            id: "s3",
            text: "Pentafsir Java membaca bytecode baris demi baris dan menukarkannya kepada kod mesin perduaan.",
          },
          {
            id: "s4",
            text: "Pemproses melaksanakan kod mesin melalui kitaran Capai-Nyahkod-Laksana dan memaparkan hasil pada peranti output.",
          },
        ],
        misconception: "mc-f5-1a-translator-types",
        explanation:
          "Atur cara Java dikompil dahulu oleh javac menjadi bytecode, kemudian bytecode ditafsir baris demi baris oleh JVM kepada kod mesin untuk dilaksanakan oleh CPU.",
      },
      {
        id: "f5-1.2.5-q06",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Teliti atur cara C di bawah. Apakah output yang akan dipaparkan pada skrin komputer selepas atur cara ini dikompil dan dilaksanakan oleh pemproses?",
        code: '#include<stdio.h>\nmain()\n{\n  int y, m = 10, c = 3;\n  y = m * c;\n  printf("%d", y);\n}',
        options: [
          { id: "a", text: "13" },
          { id: "b", text: "30" },
          { id: "c", text: "7" },
          { id: "d", text: "103" },
        ],
        answer: "b",
        explanation:
          "Pemboleh ubah m bernilai 10 dan c bernilai 3. Operasi y = m * c dilaksanakan oleh ALU sebagai 10 × 3 = 30, lalu dipaparkan pada skrin.",
      },
      {
        id: "f5-1.2.5-q17",
        kind: "mcq",
        skill: "understand",
        prompt: "Atur cara C telah dikompil kepada bahasa mesin. Ke manakah kod itu dihantar sebelum diproses oleh CPU?",
        options: [
          { id: "a", text: "Unit Aritmetik dan Logik (ALU)" },
          { id: "b", text: "Ingatan utama (RAM)" },
          { id: "c", text: "Pengkompil semula" },
          { id: "d", text: "Peranti output" },
        ],
        answer: "b",
        explanation: "Kod bahasa mesin disimpan sementara dalam ingatan utama. CPU kemudian mengambil arahan itu satu demi satu dari situ.",
      },
      {
        id: "f5-1.2.5-q08",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Melalui saluran bas yang manakah data dan arahan yang dicapai dari ingatan utama dihantar ke daftar ingatan di dalam pemproses, serta hasil akhir pemprosesan dihantar semula ke ingatan utama?",
        options: [
          { id: "a", text: "Bas data (Data bus)" },
          {
            id: "b",
            text: "Bas alamat (Address bus)",
            misconception: "mc-f5-1a-system-bus",
          },
          {
            id: "c",
            text: "Bas kawalan (Control bus)",
            misconception: "mc-f5-1a-system-bus",
          },
          {
            id: "d",
            text: "Sistem jam (Clock)",
            misconception: "mc-f5-1a-clock-speed",
          },
        ],
        answer: "a",
        explanation:
          "Dalam rumusan Subtopik 1.2.5, data dan arahan berpindah dari ingatan utama ke daftar pemproses serta hasil pemprosesan dihantar kembali ke ingatan utama melalui bas data.",
      },
      {
        id: "f5-1.2.5-q09",
        kind: "mcq",
        skill: "trace",
        prompt:
          "Jejak nilai di dalam daftar `ACC` selepas keempat-empat baris bahasa himpunan di bawah selesai dilaksanakan jika ingatan mengandungi `P = 20`, `Q = 4` dan `R = 6`.",
        code: "LOAD P\nDIV Q\nADD R\nSTORE H",
        options: [
          { id: "a", text: "11" },
          { id: "b", text: "2" },
          {
            id: "c",
            text: "86",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "d",
            text: "30",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
        ],
        answer: "a",
        explanation:
          "LOAD P memuatkan 20 ke ACC; DIV Q membahagi 20 ÷ 4 = 5 di ACC; ADD R menambah 5 + 6 = 11 di ACC; STORE H menyimpan nilai 11 ke ingatan H.",
      },
      {
        id: "f5-1.2.5-q10",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Dalam Contoh 4 buku teks, arahan kod mesin terakhir bagi atur cara menambah dua nombor ditulis sebagai `1111 00000000 (halt)`. Apakah peranan arahan `halt` tersebut kepada pemproses?",
        options: [
          {
            id: "a",
            text: "Menandakan atur cara telah tamat, jadi kitaran Capai-Nyahkod-Laksana bagi atur cara itu berhenti",
          },
          {
            id: "b",
            text: "Memberitahu pemproses supaya kembali ke arahan pertama dan mengulang atur cara dari awal",
          },
          {
            id: "c",
            text: "Menyimpan hasil tambah ke dalam ingatan utama sebelum dipaparkan pada skrin",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "d",
            text: "Menghentikan pemproses buat sementara waktu sehingga pengguna menekan sebarang kekunci untuk meneruskan atur cara",
          },
        ],
        answer: "a",
        explanation:
          "Pemproses mengulangi kitaran FDE arahan demi arahan sehingga menemui penamat atur cara (halt) yang menandakan semua arahan dalam program telah selesai dilaksanakan. Arahan halt tidak mengulang atur cara dari awal, tidak menyimpan hasil ke ingatan (itu tugas STORE) dan tidak menunggu kekunci ditekan.",
      },
      {
        id: "f5-1.2.5-q11",
        kind: "order",
        skill: "apply",
        prompt: "Susun arahan bahasa himpunan untuk mengira `P = (A + B) * C`. Semua kiraan dibuat dalam daftar ACC.",
        steps: [
          { id: "s1", text: "`LOAD A`" },
          { id: "s2", text: "`ADD B`" },
          { id: "s3", text: "`MUL C`" },
          { id: "s4", text: "`STORE P`" },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation: "Kurungan dikira dahulu. `LOAD A` dan `ADD B` memberikan A + B dalam ACC, `MUL C` mendarabnya, dan `STORE P` menyimpan hasil ke ingatan.",
      },
      {
        id: "f5-1.2.5-q12",
        kind: "order",
        skill: "apply",
        prompt: "Susun arahan bahasa himpunan untuk mengira `W = A - C * D`. `T` ialah lokasi ingatan sementara.",
        steps: [
          { id: "s1", text: "`LOAD C`" },
          { id: "s2", text: "`MUL D`" },
          { id: "s3", text: "`STORE T`" },
          { id: "s4", text: "`LOAD A`" },
          { id: "s5", text: "`SUB T`" },
          { id: "s6", text: "`STORE W`" },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation: "Darab dilakukan sebelum tolak, jadi C × D dikira dahulu dan disimpan di `T`. Kemudian A dimasukkan ke dalam ACC dan `T` ditolak daripadanya.",
      },
      {
        id: "f5-1.2.5-q13",
        kind: "mcq",
        skill: "trace",
        prompt: "Apakah output atur cara C ini selepas dikompil dan dilaksanakan?",
        code: "#include<stdio.h>\nmain()\n{ int y, m = 8, c = 4;\n  y = m * c + 5;\n  printf(\"%d\", y); }",
        options: [
          { id: "a", text: "`72`" },
          { id: "b", text: "`17`" },
          { id: "c", text: "`37`" },
          { id: "d", text: "`y`" },
        ],
        answer: "c",
        explanation: "Darab dilakukan sebelum tambah: `m * c` = 8 × 4 = 32, kemudian 32 + 5 = 37. `printf` memaparkan nilai y, bukan huruf y.",
      },
      {
        id: "f5-1.2.5-q14",
        kind: "mcq",
        skill: "recall",
        prompt: "Kod mesin sebuah atur cara sudah berada di ingatan utama. Komponen manakah yang memberikan isyarat supaya data dan arahan itu dicapai?",
        options: [
          { id: "a", text: "Unit kawalan" },
          { id: "b", text: "Pengkompil", misconception: "mc-f5-1a-translator-types" },
          { id: "c", text: "Peranti output" },
          { id: "d", text: "Ingatan ROM" },
        ],
        answer: "a",
        explanation: "Pengkompil sudah selesai tugasnya apabila kod mesin berada di ingatan. Seterusnya, unit kawalan di dalam CPU memberikan isyarat untuk mencapainya.",
      },
      {
        id: "f5-1.2.5-q15",
        kind: "mcq",
        skill: "analyse",
        prompt: "Pemproses sudah siap mengira dan hasilnya masih berada dalam daftar. Skrin masih kosong. Apakah yang perlu berlaku **seterusnya**?",
        options: [
          { id: "a", text: "Kod sumber dikompil sekali lagi kepada bahasa mesin" },
          { id: "b", text: "Arahan yang sama dinyahkod semula oleh unit kawalan" },
          { id: "c", text: "Data dimasukkan semula melalui papan kekunci" },
          { id: "d", text: "Hasil dihantar ke ingatan utama melalui bas data" },
        ],
        answer: "d",
        explanation: "Hasil tidak pergi terus dari daftar ke skrin. Hasil dihantar ke ingatan utama melalui bas data dahulu, kemudian dipamerkan pada peranti output.",
      },
      {
        id: "f5-1.2.5-q16",
        kind: "order",
        skill: "understand",
        prompt: "Seorang murid menulis atur cara C untuk mengira luas. Susun peringkat pelaksanaannya dari awal hingga akhir.",
        steps: [
          { id: "s1", text: "Kod C ditaip pada papan kekunci" },
          { id: "s2", text: "Pengkompil menukar kod C kepada bahasa mesin" },
          { id: "s3", text: "Bahasa mesin menunggu dalam RAM" },
          { id: "s4", text: "Bas data membawa arahan ke daftar pemproses" },
          { id: "s5", text: "Arahan dinyahkod dan dilaksanakan" },
          { id: "s6", text: "Nilai luas muncul pada skrin" },
        ],
        explanation: "Ikut perjalanannya: input, terjemah, simpan dalam ingatan, bawa ke pemproses, proses, dan akhirnya output.",
      },
      {
        id: "f5-1.2.5-q18",
        kind: "match",
        skill: "understand",
        prompt: "Atur cara bahasa himpunan mengira `jumlah = a + b`. Padankan setiap arahan dengan tindakannya.",
        pairs: [
          { id: "p1", left: "`LOAD a`", right: "Menyalin nilai `a` dari ingatan ke ACC" },
          { id: "p2", left: "`ADD b`", right: "Menambah nilai `b` kepada nilai dalam ACC" },
          { id: "p3", left: "`STORE jumlah`", right: "Menyimpan nilai ACC ke dalam `jumlah` di ingatan" },
        ],
        explanation: "ACC ialah daftar dalam CPU. Data dibawa masuk dengan `LOAD`, dikira, kemudian disimpan semula ke ingatan dengan `STORE`.",
      },
    ],
  },

  // =========================================================================
  // 14. f5-1.2 — BOSS: Cabaran Penguasaan 1.2: Seni Bina Komputer
  // =========================================================================
  {
    id: "f5-1.2",
    code: "1.2",
    title: "Cabaran Penguasaan 1.2: Seni Bina Komputer",
    titleMs: "Cabaran Penguasaan 1.2: Seni Bina Komputer",
    boss: true,
    game: "escape-room",
    objective:
      "Menguasai keseluruhan Bab 1.2 merangkumi kitaran FDE, komponen seni bina Von Neumann (CU, ALU, daftar, bas, jam), pemproses linear lawan talian paip, penterjemah bahasa pengaturcaraan dan pelaksanaan atur cara.",
    draw: 9,
    items: [
      {
        id: "f5-1.2-b01",
        kind: "input",
        skill: "apply",
        prompt:
          "Kunci 1: Sebuah pemproses mempunyai kelajuan sistem jam `2.4 GHz`. Berapakah nilai frekuensi kelajuan jam tersebut dalam unit `MHz`? (Masukkan nilai nombor sahaja.)",
        accept: ["2400", "2,400"],
        inputMode: "numeric",
        placeholder: "Contoh: 1000",
        traps: [
          { answer: "240", misconception: "mc-f5-1a-clock-speed" },
          { answer: "24000", misconception: "mc-f5-1a-clock-speed" },
          { answer: "0.0024", misconception: "mc-f5-1a-clock-speed" },
        ],
        explanation:
          "1 GHz = 1,000 MHz. Maka 2.4 GHz × 1,000 = 2,400 MHz.",
      },
      {
        id: "f5-1.2-b02",
        kind: "input",
        skill: "trace",
        prompt:
          "Kunci 2: Dalam pemproses semasa yang menggunakan teknik talian paip (pipelining), setiap arahan melalui 3 fasa (`IF`, `ID`, `EX`) dengan masa `1 milisaat` bagi setiap fasa. Berapakah jumlah masa (dalam milisaat) yang diperlukan untuk menyelesaikan **4 arahan** berturut-turut?",
        accept: ["6", "6ms", "6 milisaat"],
        inputMode: "numeric",
        placeholder: "Masukkan bilangan milisaat",
        traps: [
          { answer: "12", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { answer: "5", misconception: "mc-f5-1a-linear-vs-pipelining" },
          { answer: "4", misconception: "mc-f5-1a-linear-vs-pipelining" },
        ],
        explanation:
          "Dengan teknik talian paip: Arahan 1 tamat pada ms ke-3, Arahan 2 pada ms ke-4, Arahan 3 pada ms ke-5, dan Arahan 4 pada ms ke-6 (berbanding 12 ms secara linear).",
      },
      {
        id: "f5-1.2-b03",
        kind: "match",
        skill: "recall",
        prompt:
          "Kunci 3: Padankan setiap komponen dalam seni bina Von Neumann dengan fungsinya yang tepat.",
        pairs: [
          {
            id: "p1",
            left: "PC (Program Counter)",
            right: "Menunjuk alamat arahan seterusnya yang bakal dicapai",
          },
          {
            id: "p2",
            left: "IR (Instruction Register)",
            right: "Menyimpan arahan terkini untuk dinyahkod oleh Unit Kawalan",
          },
          {
            id: "p3",
            left: "ACC (Accumulator)",
            right: "Menyimpan data input dan hasil output bagi operasi ALU",
          },
          {
            id: "p4",
            left: "Bas Alamat (Address Bus)",
            right: "Membawa alamat lokasi data di dalam RAM atau alamat peranti I/O",
          },
        ],
        explanation: "Ikuti perjalanan satu arahan: PC memberi alamatnya, bas alamat membawa alamat itu ke ingatan, IR memegang arahan yang tiba, dan ACC menyimpan hasil kiraan ALU.",
      },
      {
        id: "f5-1.2-b04",
        kind: "match",
        skill: "understand",
        prompt:
          "Kunci 4: Padankan bahasa pengaturcaraan berikut dengan kaedah penterjemahan yang betul.",
        pairs: [
          {
            id: "p1",
            left: "Bahasa Himpunan (Assembly)",
            right: "Diterjemahkan kepada kod mesin menggunakan Assembler",
          },
          {
            id: "p2",
            left: "Bahasa C dan COBOL",
            right: "Seluruh kod sumber ditukar sekaligus menggunakan Pengkompil (Compiler)",
          },
          {
            id: "p3",
            left: "Bahasa Python dan PHP",
            right: "Kod sumber ditukar baris demi baris menggunakan Pentafsir (Interpreter)",
          },
          {
            id: "p4",
            left: "Bahasa Java",
            right: "Dikompil oleh javac kepada bytecode dan ditafsir baris demi baris dalam JVM",
          },
        ],
        explanation: "Pengkompil menterjemah semua kod sekali gus, manakala pentafsir menterjemah sebaris demi sebaris. Java menggunakan kedua-duanya: kod dikompil kepada bytecode dahulu, kemudian JVM mentafsirkannya. Sebab itu atur cara Java boleh berjalan pada pelbagai komputer.",
      },
      {
        id: "f5-1.2-b05",
        kind: "sort",
        skill: "understand",
        prompt:
          "Kunci 5: Asingkan komponen dan ciri berikut kepada Unit Ingatan, Unit Pemprosesan Pusat (CPU) atau Peranti Input/Output.",
        buckets: [
          { id: "cpu", label: "Unit Pemprosesan Pusat (CPU)" },
          { id: "ingatan", label: "Unit Ingatan Utama" },
          { id: "io", label: "Peranti Input & Output" },
        ],
        cards: [
          { id: "c1", text: "Unit Kawalan, ALU dan Daftar (MAR, MDR, ACC)", bucket: "cpu" },
          { id: "c2", text: "Ingatan para (cache) Tahap 1 bersaiz 8 KB hingga 64 KB pada cip", bucket: "cpu" },
          {
            id: "c3",
            text: "RAM yang bersifat meruap apabila bekalan elektrik terputus",
            bucket: "ingatan",
            misconception: "mc-f5-1a-cache-memory",
          },
          {
            id: "c4",
            text: "ROM (Ingatan Baca Sahaja) yang menyimpan set arahan secara kekal",
            bucket: "ingatan",
            misconception: "mc-f5-1a-cache-memory",
          },
          { id: "c5", text: "Pengimbas, papan kekunci, pencetak dan pembesar suara", bucket: "io" },
        ],
        explanation: "CPU memproses, ingatan utama menyimpan, dan peranti input atau output berhubung dengan pengguna. Berhati-hati dengan ingatan para: walaupun namanya ingatan, L1 terletak pada cip CPU.",
      },
      {
        id: "f5-1.2-b06",
        kind: "order",
        skill: "trace",
        prompt:
          "Kunci 6: Susun langkah komunikasi daftar di dalam CPU semasa fasa Capai (Fetch) dan Nyahkod (Decode) berlaku.",
        steps: [
          {
            id: "s1",
            text: "Daftar PC memegang alamat lokasi ingatan utama bagi arahan yang hendak dicapai.",
          },
          {
            id: "s2",
            text: "Alamat daripada PC disalin ke dalam daftar MAR dan nilai PC bertambah untuk arahan berikutnya.",
          },
          {
            id: "s3",
            text: "Arahan daripada lokasi ingatan utama yang ditunjuk oleh MAR dibaca masuk ke dalam daftar MDR.",
          },
          {
            id: "s4",
            text: "Kandungan arahan di dalam MDR dihantar ke daftar IR.",
          },
          {
            id: "s5",
            text: "Unit Kawalan menyahkod arahan di dalam IR bagi menentukan operasi yang perlu dilaksanakan oleh ALU.",
          },
        ],
        misconception: "mc-f5-1a-register-roles",
        explanation:
          "Semasa fasa Capai dan Nyahkod, alamat bergerak PC → MAR → lokasi RAM, manakala arahan bergerak RAM → MDR → IR untuk dinyahkod oleh Unit Kawalan.",
      },
      {
        id: "f5-1.2-b07",
        kind: "order",
        skill: "apply",
        prompt:
          "Kunci 7: Susun arahan bahasa himpunan untuk mengira nilai `Z = (K * L) - M` dan menyimpan hasilnya ke lokasi ingatan `Z`.",
        steps: [
          {
            id: "s1",
            text: "LOAD K      ; Capai nilai K dari ingatan utama ke dalam daftar ACC",
          },
          {
            id: "s2",
            text: "MUL L       ; Darab nilai K di dalam ACC dengan nilai L",
          },
          {
            id: "s3",
            text: "SUB M       ; Tolak nilai M daripada hasil darab di dalam ACC",
          },
          {
            id: "s4",
            text: "STORE Z     ; Simpan hasil akhir dari ACC ke lokasi ingatan Z",
          },
        ],
        misconception: "mc-f5-1a-assembly-mnemonics",
        explanation:
          "Nilai K dimuatkan ke ACC dahulu, didarab dengan L (K * L), ditolak dengan M ((K * L) - M), dan akhirnya disimpan ke Z menggunakan STORE Z.",
      },
      {
        id: "f5-1.2-b08",
        kind: "bug",
        skill: "debug",
        prompt:
          "Kunci 8: Seorang pengatur cara menulis kod bahasa himpunan di bawah untuk mengira persamaan `HASIL = X * Y + Z`, tetapi SATU baris menggunakan simbol arahan yang SALAH. Tekan baris yang mengandungi ralat tersebut.",
        lines: [
          "LOAD X       ; Capai nilai X dari ingatan ke ACC",
          "DIV Y        ; Darab nilai X di dalam ACC dengan Y",
          "ADD Z        ; Tambah nilai Z kepada hasil di dalam ACC",
          "STORE HASIL  ; Simpan jawapan akhir ke lokasi ingatan HASIL",
        ],
        answer: 1,
        lineTraps: {
          "0": "mc-f5-1a-assembly-mnemonics",
          "2": "mc-f5-1a-assembly-mnemonics",
          "3": "mc-f5-1a-assembly-mnemonics",
        },
        explanation:
          "Baris ke-2 menggunakan DIV Y (operasi bahagi), sedangkan bagi operasi darab X * Y simbol bahasa himpunan yang betul ialah MUL Y atau MPY Y.",
      },
      {
        id: "f5-1.2-b09",
        kind: "multi",
        skill: "analyse",
        prompt:
          "Kunci 9: Pilih SEMUA pernyataan yang BENAR mengenai pemproses semasa berbanding pemproses linear.",
        options: [
          {
            id: "a",
            text: "Pemproses semasa menggunakan teknik talian paip (pipelining) yang membenarkan pertindihan fasa arahan",
          },
          {
            id: "b",
            text: "Pemproses semasa mampu melaksanakan pelbagai tugas dalam satu masa (multitasking)",
          },
          {
            id: "c",
            text: "Pemproses semasa lebih efektif bagi melaksanakan set arahan yang panjang dan kompleks",
          },
          {
            id: "d",
            text: "Pemproses semasa mengambil masa 9 milisaat untuk 3 arahan manakala pemproses linear hanya 5 milisaat",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
          {
            id: "e",
            text: "Pemproses semasa hanya memulakan arahan kedua selepas fasa EX arahan pertama selesai sepenuhnya",
            misconception: "mc-f5-1a-linear-vs-pipelining",
          },
        ],
        answer: ["a", "b", "c"],
        explanation:
          "Pemproses semasa (tidak linear/selari) memanfaatkan teknik talian paip secara bertindih (3 arahan = 5 ms), menyokong multitasking dan efektif untuk arahan kompleks.",
      },
      {
        id: "f5-1.2-b10",
        kind: "mcq",
        skill: "understand",
        prompt:
          "Kunci 10: Antara pasangan komponen CPU berikut, yang manakah amat penting secara khusus untuk mengendalikan komunikasi alamat serta keluar masuk data antara memori (ingatan utama) dengan unit pemproses?",
        options: [
          { id: "a", text: "Daftar MAR dan daftar MDR" },
          {
            id: "b",
            text: "Sistem jam dan pembesar suara",
            misconception: "mc-f5-1a-clock-speed",
          },
          {
            id: "c",
            text: "Pengkompil javac dan pentafsir Python",
            misconception: "mc-f5-1a-translator-types",
          },
          { id: "d", text: "Papan kekunci dan pencetak" },
        ],
        answer: "a",
        explanation:
          "Ruangan Tahukah Anda dalam Subtopik 1.2.2 menegaskan bahawa daftar MAR (memegang alamat lokasi memori) dan daftar MDR (memegang aliran data/arahan memori) menghubungkan komunikasi memori dengan unit pemproses.",
      },
      {
        id: "f5-1.2-b11",
        kind: "mcq",
        skill: "analyse",
        prompt:
          "Kunci 11: Mengapakah sebahagian kecil pengatur cara sistem masih menulis atur cara dalam bahasa himpunan (assembly language) walaupun bahasa aras tinggi jauh lebih mudah dipelajari?",
        options: [
          {
            id: "a",
            text: "Untuk mengawal perkakasan khas secara langsung dan melaksanakan tugas tertentu dengan sangat cepat",
          },
          {
            id: "b",
            text: "Kerana bahasa himpunan tidak memerlukan sebarang pengetahuan tentang seni bina pemproses",
            misconception: "mc-f5-1a-assembly-mnemonics",
          },
          {
            id: "c",
            text: "Kerana kod bahasa himpunan boleh dijalankan terus tanpa melalui Assembler",
            misconception: "mc-f5-1a-translator-types",
          },
          {
            id: "d",
            text: "Kerana bahasa himpunan mempunyai kemudahalihan (portability) lebih tinggi daripada Java dan Python",
          },
        ],
        answer: "a",
        explanation:
          "Bahasa himpunan masih digunakan bagi tujuan khusus seperti mengawal perkakasan khas secara terus dan melakukan tugas berprestasi tinggi dengan sangat cepat.",
      },
      {
        id: "f5-1.2-b12",
        kind: "input",
        skill: "apply",
        prompt: "Kunci 12: Satu arahan mengambil satu kitaran mesin. Berapa **juta** arahan dapat dilaksanakan oleh pemproses `1.5 GHz` dalam satu saat?",
        accept: ["1500", "1,500"],
        inputMode: "numeric",
        placeholder: "Bilangan juta...",
        traps: [
          { answer: "15", misconception: "mc-f5-1a-clock-speed" },
          { answer: "150", misconception: "mc-f5-1a-clock-speed" },
          { answer: "1.5", misconception: "mc-f5-1a-clock-speed" },
        ],
        explanation: "1.5 GHz = 1,500 MHz, iaitu 1,500 juta kitaran sesaat. Satu kitaran bagi satu arahan memberikan 1,500 juta arahan.",
      },
      {
        id: "f5-1.2-b13",
        kind: "match",
        skill: "recall",
        prompt: "Kunci 13: Padankan setiap istilah dengan huraiannya.",
        pairs: [
          { id: "p1", left: "Pemproses", right: "Komponen yang menjadi otak sistem komputer" },
          { id: "p2", left: "Set arahan", right: "Arahan dalam kod perduaan yang membina semua perisian" },
          { id: "p3", left: "Sistem bas", right: "Penghubung CPU, ingatan serta peranti input dan output", misconception: "mc-f5-1a-system-bus" },
          { id: "p4", left: "Bahasa aras rendah", right: "Arahan komputer dalam bentuk simbol yang ringkas" },
        ],
        explanation: "Bahasa aras rendah ialah cara manusia menulis arahan yang dekat dengan mesin. Istilah yang lain pula menerangkan perkakasan dan arahan yang dijalankannya.",
      },
      {
        id: "f5-1.2-b14",
        kind: "multi",
        skill: "analyse",
        prompt: "Kunci 14: Pilih SEMUA pernyataan yang benar tentang ingatan utama.",
        options: [
          { id: "a", text: "Setiap sel ingatan mempunyai alamat dan kandungan" },
          { id: "b", text: "Kandungan RAM kekal walaupun komputer dimatikan", misconception: "mc-f5-1a-cache-memory" },
          { id: "c", text: "Data dan arahan yang sedang digunakan dipegang di RAM" },
          { id: "d", text: "Operasi tambah dan tolak dilakukan di dalam RAM", misconception: "mc-f5-1a-cu-vs-alu" },
          { id: "e", text: "Set arahan dalam ROM kekal selama-lamanya" },
        ],
        answer: ["a", "c", "e"],
        explanation: "Ingatan memegang data dan arahan pada alamat tertentu, tetapi tidak mengira. Kiraan ialah tugas ALU. RAM meruap, manakala ROM kekal.",
      },
      {
        id: "f5-1.2-b15",
        kind: "binary",
        skill: "trace",
        prompt: "Kunci 15: Alamat tiga sel ingatan pertama ialah `1000 0000`, `1000 0001` dan `1000 0010`. Tetapkan bit bagi alamat sel yang **keempat**.",
        bits: 8,
        target: 131,
        explanation: "Alamat ingatan ialah nombor perduaan yang meningkat satu demi satu. Selepas `1000 0010` ialah `1000 0011`.",
      },
      {
        id: "f5-1.2-b16",
        kind: "bug",
        skill: "debug",
        prompt: "Kunci 16: Poster kelas tentang CPU mempunyai SATU baris yang salah. Tekan baris itu.",
        lines: [
          "Daftar menyimpan data sementara sebelum dihantar ke ALU.",
          "Jam menjana denyutan pada kadar yang tetap.",
          "ALU menyahkod arahan dan menjana isyarat kawalan.",
          "Unit kawalan menerima denyutan daripada sistem jam.",
        ],
        answer: 2,
        explanation: "Menyahkod arahan dan menjana isyarat ialah tugas unit kawalan. ALU melakukan operasi aritmetik dan operasi logik.",
      },
      {
        id: "f5-1.2-b17",
        kind: "sort",
        skill: "apply",
        prompt: "Kunci 17: Pemproses melaksanakan arahan untuk mendarab 6 dengan 7. Kelaskan setiap kejadian mengikut proses dalam kitaran mesin.",
        buckets: [
          { id: "b1", label: "Capai (IF)" },
          { id: "b2", label: "Nyahkod (ID)" },
          { id: "b3", label: "Laksana (EX)" },
        ],
        cards: [
          { id: "c1", text: "Arahan dibawa dari ingatan utama ke daftar", bucket: "b1", misconception: "mc-f5-1a-fde-order" },
          { id: "c2", text: "Nilai 6 dan 7 dibaca dari RAM", bucket: "b1", misconception: "mc-f5-1a-fde-order" },
          { id: "c3", text: "Unit kawalan mendapati bahawa ALU perlu mendarab", bucket: "b2", misconception: "mc-f5-1a-cu-vs-alu" },
          { id: "c4", text: "Arahan diterjemah untuk menentukan jenis operasinya", bucket: "b2", misconception: "mc-f5-1a-fde-order" },
          { id: "c5", text: "ALU menghasilkan nilai 42", bucket: "b3", misconception: "mc-f5-1a-cu-vs-alu" },
        ],
        explanation: "Capai membawa data dan arahan ke daftar, nyahkod menentukan operasi yang diperlukan, dan laksana membuat kiraan sebenar.",
      },
      {
        id: "f5-1.2-b18",
        kind: "input",
        skill: "trace",
        prompt: "Kunci 18: Ingatan mengandungi `P = 9`, `Q = 4` dan `R = 6`. Apakah nilai yang disimpan di `H`?",
        code: "LOAD P\nMUL Q\nSUB R\nSTORE H",
        accept: ["30"],
        inputMode: "numeric",
        placeholder: "Nilai H...",
        traps: [
          { answer: "42", misconception: "mc-f5-1a-assembly-mnemonics" },
          { answer: "19", misconception: "mc-f5-1a-assembly-mnemonics" },
        ],
        explanation: "ACC: 9, kemudian 9 × 4 = 36, kemudian 36 - 6 = 30. `STORE H` menyimpan 30.",
      },
      {
        id: "f5-1.2-b19",
        kind: "mcq",
        skill: "analyse",
        prompt: "Kunci 19: Tiga fail ditulis dalam bahasa himpunan, C++ dan Ruby mengikut turutan. Apakah penterjemah yang diperlukan mengikut turutan yang sama?",
        options: [
          { id: "a", text: "Pengkompil, pentafsir, Assembler", misconception: "mc-f5-1a-translator-types" },
          { id: "b", text: "Assembler, pengkompil, pentafsir" },
          { id: "c", text: "Pentafsir, Assembler, pengkompil", misconception: "mc-f5-1a-translator-types" },
          { id: "d", text: "Assembler, pentafsir, pengkompil", misconception: "mc-f5-1a-translator-types" },
        ],
        answer: "b",
        explanation: "Bahasa himpunan sentiasa memerlukan Assembler. C++ dikompil sepenuhnya, manakala Ruby ditafsir baris demi baris.",
      },
    ],
  },
];
