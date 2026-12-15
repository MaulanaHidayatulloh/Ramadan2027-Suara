(() => {
  const list = document.getElementById("daily-dua-list");
  if (!list) return;

  const duas = [
    {
      title: "Doa Memohon Keberkahan Ramadan",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic:
        "اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ وَالتَّوْفِيقِ لِمَا تُحِبُّ وَتَرْضَى",
      latin:
        "Allahumma ahillahu 'alaina bil-amni wal-iman, was-salamati wal-islam, wat-taufiqi lima tuhibbu wa tardha.",
      meaning:
        "Ya Allah, hadirkanlah bulan ini kepada kami dengan keamanan, keimanan, keselamatan, Islam, serta kemampuan melakukan hal yang Engkau cintai dan ridai.",
      source:
        "Doa melihat hilal — HR. Ahmad dan Ad-Darimi (redaksi memiliki beberapa riwayat).",
    },
    {
      title: "Doa Berbuka Puasa",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic:
        "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
      latin:
        "Dzahabazh-zhama'u wabtallatil-'uruqu wa tsabatal-ajru insya Allah.",
      meaning:
        "Telah hilang rasa haus, urat-urat telah basah, dan pahala telah ditetapkan, insya Allah.",
      source: "HR. Abu Dawud no. 2357.",
    },
    {
      title: "Doa Memohon Ampunan pada Lailatul Qadar",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
      latin: "Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni.",
      meaning:
        "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan menyukai pemberian maaf, maka maafkanlah aku.",
      source: "HR. At-Tirmidzi no. 3513.",
    },
    {
      title: "Doa Memohon Kebaikan Dunia dan Akhirat",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      latin:
        "Rabbana atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar.",
      meaning:
        "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.",
      source: "Al-Qur’an, Surah Al-Baqarah ayat 201.",
    },
    {
      title: "Doa untuk Kedua Orang Tua",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic:
        "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
      latin:
        "Rabbana-ghfir li wa liwalidayya wa lil-mu'minina yauma yaqumul-hisab.",
      meaning:
        "Ya Tuhan kami, ampunilah aku, kedua orang tuaku, dan orang-orang mukmin pada hari terjadinya perhitungan.",
      source: "Al-Qur’an, Surah Ibrahim ayat 41.",
    },
    {
      title: "Doa Memohon Ampunan dan Rahmat",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
      latin:
        "Rabbana zhalamna anfusana wa illam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
      meaning:
        "Ya Tuhan kami, kami telah menzalimi diri kami sendiri. Jika Engkau tidak mengampuni dan merahmati kami, niscaya kami termasuk orang-orang yang rugi.",
      source: "Al-Qur’an, Surah Al-A’raf ayat 23.",
    },
    {
      title: "Lafaz Niat Puasa Ramadan",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic:
        "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَذِهِ السَّنَةِ لِلَّهِ تَعَالَى",
      latin:
        "Nawaitu shauma ghadin 'an adaa'i fardhi syahri Ramadhaana haadzihis-sanati lillaahi ta'aalaa.",
      meaning:
        "Aku berniat berpuasa esok hari untuk menunaikan kewajiban bulan Ramadan tahun ini karena Allah Ta'ala.",
      source:
        "Lafaz niat yang umum diajarkan dalam fikih. Niat pada dasarnya dilakukan di dalam hati; melafazkannya bukan syarat sah puasa.",
    },
    {
      title: "Doa Ketika Dicela Saat Berpuasa",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic: "إِنِّي صَائِمٌ",
      latin: "Innii shaa'im.",
      meaning: "Sesungguhnya aku sedang berpuasa.",
      source: "HR. Al-Bukhari no. 1904 dan Muslim no. 1151.",
    },
    {
      title: "Doa Memohon Agar Amal Diterima",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
      latin: "Rabbanaa taqabbal minnaa innaka antas-samii'ul-'aliim.",
      meaning:
        "Ya Tuhan kami, terimalah amal dari kami. Sesungguhnya Engkaulah Yang Maha Mendengar lagi Maha Mengetahui.",
      source: "Al-Qur’an, Surah Al-Baqarah ayat 127.",
    },
    {
      title: "Doa Memohon Ampunan untuk Diri dan Sesama Mukmin",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
      latin:
        "Rabbana-ghfir lana dzunubana wa israfana fi amrina wa tsabbit aqdamana wanshurna 'alal-qaumil-kafirin.",
      meaning:
        "Ya Tuhan kami, ampunilah dosa-dosa kami dan tindakan kami yang berlebihan, teguhkanlah pendirian kami, serta tolonglah kami.",
      source: "Al-Qur’an, Surah Ali ‘Imran ayat 147.",
    },
    {
      title: "Doa Memohon Petunjuk, Ketakwaan, dan Kecukupan",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic:
        "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
      latin:
        "Allahumma innii as'alukal-hudaa wat-tuqaa wal-'afaafa wal-ghinaa.",
      meaning:
        "Ya Allah, aku memohon kepada-Mu petunjuk, ketakwaan, kesucian diri, dan kecukupan.",
      source: "HR. Muslim no. 2721.",
    },
    {
      title: "Doa Memohon Pertolongan untuk Beribadah",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic:
        "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
      latin:
        "Allahumma a'innii 'alaa dzikrika wa syukrika wa husni 'ibaadatik.",
      meaning:
        "Ya Allah, tolonglah aku agar senantiasa mengingat-Mu, bersyukur kepada-Mu, dan beribadah dengan baik kepada-Mu.",
      source: "HR. Abu Dawud no. 1522 dan An-Nasa’i no. 1303.",
    },
    {
      title: "Doa Agar Hati Tetap Teguh",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
      latin: "Yaa muqallibal-quluub, tsabbit qalbii 'alaa diinika.",
      meaning:
        "Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.",
      source: "HR. At-Tirmidzi no. 2140.",
    },
    {
      title: "Sayyidul Istighfar",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic:
        "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
      latin:
        "Allahumma anta rabbii laa ilaaha illaa anta, khalaqtanii wa ana 'abduka, wa ana 'alaa 'ahdika wa wa'dika mastatha'tu. A'uudzu bika min syarri maa shana'tu. Abuu'u laka bini'matika 'alayya, wa abuu'u bidzanbii, faghfir lii fa innahu laa yaghfirudz-dzunuuba illaa anta.",
      meaning:
        "Ya Allah, Engkau Tuhanku, tiada Tuhan selain Engkau. Engkau menciptakanku dan aku adalah hamba-Mu. Aku mengakui nikmat-Mu dan dosaku, maka ampunilah aku; sungguh tidak ada yang mengampuni dosa selain Engkau.",
      source: "HR. Al-Bukhari no. 6306.",
    },
    {
      title: "Istighfar dan Taubat",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
      latin: "Astaghfirullaaha wa atuubu ilaih.",
      meaning: "Aku memohon ampun kepada Allah dan bertobat kepada-Nya.",
      source: "HR. Al-Bukhari no. 6307 dan Muslim no. 2702.",
    },
    {
      title: "Doa Memohon Perlindungan dari Api Neraka",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
      latin:
        "Rabbanaa innanaa aamannaa faghfir lanaa dzunuubanaa wa qinaa 'adzaaban-naar.",
      meaning:
        "Ya Tuhan kami, sesungguhnya kami telah beriman. Ampunilah dosa-dosa kami dan lindungilah kami dari azab neraka.",
      source: "Al-Qur’an, Surah Ali ‘Imran ayat 16.",
    },
    {
      title: "Doa Memohon Kesabaran dan Keteguhan",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
      latin:
        "Rabbanaa afrigh 'alainaa shabran wa tsabbit aqdaamanaa wanshurnaa 'alal-qaumil-kaafiriin.",
      meaning:
        "Ya Tuhan kami, limpahkanlah kesabaran kepada kami, teguhkanlah pendirian kami, dan tolonglah kami.",
      source: "Al-Qur’an, Surah Al-Baqarah ayat 250.",
    },
    {
      title: "Doa Memohon Rahmat dan Ampunan",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic: "رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
      latin: "Rabbighfir warham wa anta khairur-raahimiin.",
      meaning:
        "Ya Tuhanku, ampunilah dan rahmatilah, Engkaulah sebaik-baik pemberi rahmat.",
      source: "Al-Qur’an, Surah Al-Mu’minun ayat 118.",
    },
    {
      title: "Doa Berlindung dari Kesedihan dan Kesulitan",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic:
        "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
      latin:
        "Allahumma innii a'uudzu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dhala'id-daini wa ghalabatir-rijaal.",
      meaning:
        "Ya Allah, aku berlindung kepada-Mu dari kegelisahan, kesedihan, kelemahan, kemalasan, sifat pengecut, kebakhilan, lilitan utang, dan tekanan orang lain.",
      source: "HR. Al-Bukhari no. 6369.",
    },
    {
      title: "Doa Agar Tidak Menyimpang Setelah Mendapat Petunjuk",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ",
      latin:
        "Rabbanaa laa tuzigh quluubanaa ba'da idz hadaitanaa wa hab lanaa min ladunka rahmah, innaka antal-wahhaab.",
      meaning:
        "Ya Tuhan kami, janganlah Engkau jadikan hati kami menyimpang setelah Engkau beri petunjuk. Anugerahkanlah rahmat dari sisi-Mu; sungguh Engkaulah Maha Pemberi.",
      source: "Al-Qur’an, Surah Ali ‘Imran ayat 8.",
    },
    {
      title: "Doa untuk Orang-Orang Beriman",
      category: "quran",
      categoryLabel: "Doa Al-Qur’an",
      arabic:
        "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
      latin:
        "Rabbana-ghfir lanaa wa li ikhwaaninalladziina sabaquunaa bil-iimaan, wa laa taj'al fii quluubinaa ghillan lilladziina aamanuu, rabbanaa innaka ra'uufur-rahiim.",
      meaning:
        "Ya Tuhan kami, ampunilah kami dan saudara-saudara kami yang telah beriman lebih dahulu, serta janganlah Engkau tanamkan kedengkian dalam hati kami terhadap orang-orang beriman. Sungguh Engkau Maha Penyantun lagi Maha Penyayang.",
      source: "Al-Qur’an, Surah Al-Hasyr ayat 10.",
    },
    {
      title: "Doa Masuk Masjid",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      latin: "Allahummaftah lii abwaaba rahmatik.",
      meaning: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
      source: "HR. Muslim no. 713.",
    },
    {
      title: "Doa Keluar Masjid",
      category: "daily",
      categoryLabel: "Doa Harian",
      arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
      latin: "Allahumma innii as'aluka min fadhlik.",
      meaning: "Ya Allah, sesungguhnya aku memohon karunia dari-Mu.",
      source: "HR. Muslim no. 713.",
    },
    {
      title: "Doa untuk Orang yang Memberi Hidangan Berbuka",
      category: "ramadan",
      categoryLabel: "Seputar Ramadan",
      arabic:
        "أَفْطَرَ عِنْدَكُمُ الصَّائِمُونَ وَأَكَلَ طَعَامَكُمُ الْأَبْرَارُ وَصَلَّتْ عَلَيْكُمُ الْمَلَائِكَةُ",
      latin:
        "Afthara 'indakumush-shaa'imuun, wa akala tha'aamakumul-abraar, wa shallat 'alaikumul-malaa'ikah.",
      meaning:
        "Semoga orang-orang yang berpuasa berbuka di tempat kalian, orang-orang baik menyantap makanan kalian, dan para malaikat mendoakan kalian.",
      source: "HR. Abu Dawud no. 3854.",
    },
  ];

  let activeCategory = "all";
  const escapeHTML = (value) =>
    value.replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  function render() {
    const filtered =
      activeCategory === "all"
        ? duas
        : duas.filter((dua) => dua.category === activeCategory);
    document.getElementById("dua-result-count").textContent =
      `${filtered.length} doa pilihan`;
    list.innerHTML = filtered
      .map(
        (dua, index) => `
      <article class="rounded-2xl border border-[#e0ebe4] bg-white p-5 shadow-[0_12px_35px_rgba(20,60,40,0.045)] sm:rounded-3xl sm:p-7">
        <div class="flex items-center gap-3"><span class="grid size-8 place-items-center rounded-lg bg-[#eaf6ef] text-[10px] font-extrabold text-primary">${String(index + 1).padStart(2, "0")}</span><span class="text-[9px] font-extrabold uppercase tracking-[0.12em] text-primary">${escapeHTML(dua.categoryLabel)}</span></div>
        <h3 class="mb-5 mt-4 font-display text-xl font-bold text-[#183e2f]">${escapeHTML(dua.title)}</h3>
        <p class="mb-6 rounded-2xl bg-[#f2f8f4] px-4 py-6 text-center font-serif text-2xl leading-[2] text-[#164b36] sm:px-6 sm:text-3xl" lang="ar" dir="rtl">${escapeHTML(dua.arabic)}</p>
        <div class="mt-4"><h4 class="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-primary">Latin</h4><p class="text-xs leading-7 italic text-[#284c3a]">${escapeHTML(dua.latin)}</p></div>
        <div class="mt-4"><h4 class="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-primary">Artinya</h4><p class="text-xs leading-7 text-[#5c6e63]">${escapeHTML(dua.meaning)}</p></div>
        <div class="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#edf1ee] pt-4 sm:flex-row sm:items-center"><small class="text-[10px] leading-relaxed text-[#929e96]">${escapeHTML(dua.source)}</small><button type="button" class="shrink-0 rounded-full border border-[#d6e8dc] bg-white px-4 py-2.5 text-[10px] font-extrabold text-primary transition hover:bg-[#eaf6ef]" data-copy-dua="${index}" aria-label="Salin ${escapeHTML(dua.title)}">Salin doa <span aria-hidden="true">↗</span></button></div>
        <p class="mt-1.5 min-h-3 text-[10px] text-primary" id="dua-copy-feedback-${index}" role="status"></p>
      </article>`,
      )
      .join("");

    list.querySelectorAll("[data-copy-dua]").forEach((button) => {
      button.addEventListener("click", async () => {
        const dua = filtered[Number(button.dataset.copyDua)];

        const text = `${dua.title}
        ${dua.arabic}
        ${dua.latin}
        ${dua.meaning}
        ${dua.source}`;

        // Ambil elemen feedback berdasarkan ID
        const feedback = document.getElementById(
          `dua-copy-feedback-${button.dataset.copyDua}`,
        );

        if (!feedback) return;

        try {
          // Gunakan Clipboard API jika tersedia
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
          } else {
            // Fallback untuk browser yang tidak mendukung Clipboard API
            const textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);
            textarea.select();

            const copied = document.execCommand("copy");
            textarea.remove();

            if (!copied) {
              throw new Error("Gagal menyalin doa.");
            }
          }

          feedback.textContent = "Doa berhasil disalin.";
        } catch (error) {
          feedback.textContent =
            "Doa gagal disalin. Silakan salin secara manual.";
          console.error("Copy doa error:", error);
        }
      });
    });
  }

  document.querySelectorAll("[data-dua-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.duaCategory;
      document.querySelectorAll("[data-dua-category]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("bg-[#eaf6ef]", active);
        item.classList.toggle("text-primary", active);
        item.classList.toggle("text-[#627269]", !active);
        item.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  render();

  // Switch between Doa Harian and Baca Al-Qur'an in the Direction main content.
  const directionTabs = document.querySelectorAll("[data-direction-tab]");
  const directionPanels = {
    doa: document.getElementById("doa-panel"),
    quran: document.getElementById("quran-panel"),
  };

  directionTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.directionTab;

      directionTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });

      Object.entries(directionPanels).forEach(([name, panel]) => {
        if (panel) panel.hidden = name !== selected;
      });
    });
  });
})();
