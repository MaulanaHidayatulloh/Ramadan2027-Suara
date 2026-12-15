(() => {
  const calendarRoot = document.getElementById("ramadan-calendar-days");
  const quoteElement = document.getElementById("ramadan-daily-quote");
  if (!calendarRoot || !quoteElement) return;

  // Kalender Hijriah Indonesia 2027 memperkirakan 1 Ramadan pada 8 Februari 2027.
  // Perbarui tanggal ini jika ada penetapan resmi yang berbeda.
  const RAMADAN_START = new Date(Date.UTC(2027, 1, 8));
  const RAMADAN_DAYS = 30;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const quotes = [
    [
      "Jadikan Ramadan sebagai kesempatan untuk menumbuhkan kebaikan, satu langkah kecil setiap hari.",
      "Pengingat Ramadan",
    ],
    [
      "Puasa bukan hanya menahan lapar, tetapi juga melatih hati untuk lebih sabar.",
      "Refleksi Ramadan",
    ],
    [
      "Kebaikan yang sederhana tetap berarti ketika dilakukan dengan tulus.",
      "Pengingat Ramadan",
    ],
    [
      "Jangan menunggu menjadi sempurna untuk mulai memperbaiki diri.",
      "Refleksi Ramadan",
    ],
    [
      "Ramadan mengajarkan kita bahwa cukup sering kali lebih menenangkan daripada berlebihan.",
      "Pengingat Ramadan",
    ],
    [
      "Lisan yang terjaga dan hati yang lapang adalah bagian dari indahnya ibadah.",
      "Refleksi Ramadan",
    ],
    [
      "Sisihkan waktu untuk bersyukur, bahkan atas hal-hal kecil yang sering terlupakan.",
      "Pengingat Ramadan",
    ],
    [
      "Tidak semua kebaikan harus terlihat; sebagian cukup diketahui oleh Allah.",
      "Refleksi Ramadan",
    ],
    [
      "Jadikan setiap hari kesempatan untuk lebih dekat kepada Allah dan sesama.",
      "Pengingat Ramadan",
    ],
    [
      "Kesabaran bukan berarti diam, tetapi tetap memilih kebaikan dalam keadaan sulit.",
      "Refleksi Ramadan",
    ],
    [
      "Berbagi tidak selalu tentang jumlah, tetapi tentang kepedulian.",
      "Pengingat Ramadan",
    ],
    [
      "Hati yang bersyukur akan menemukan alasan untuk berbuat baik.",
      "Refleksi Ramadan",
    ],
    [
      "Luangkan waktu untuk mendengar, memahami, dan memaafkan.",
      "Pengingat Ramadan",
    ],
    [
      "Jangan remehkan doa yang dipanjatkan dengan penuh harap.",
      "Pengingat Ramadan",
    ],
    [
      "Ramadan adalah ruang untuk belajar mengendalikan diri, bukan menghakimi orang lain.",
      "Refleksi Ramadan",
    ],
    [
      "Satu ayat yang direnungkan dapat menjadi awal perubahan yang besar.",
      "Pengingat Ramadan",
    ],
    [
      "Kebaikan yang konsisten lebih bermakna daripada semangat yang hanya sesaat.",
      "Refleksi Ramadan",
    ],
    [
      "Saat tangan memberi, semoga hati juga belajar menjadi lebih lapang.",
      "Pengingat Ramadan",
    ],
    [
      "Gunakan waktu dengan bijak; setiap hari adalah kesempatan yang tidak terulang.",
      "Refleksi Ramadan",
    ],
    [
      "Memaafkan bukan selalu mudah, tetapi hati yang lapang layak diperjuangkan.",
      "Pengingat Ramadan",
    ],
    [
      "Jaga niat dalam setiap langkah, karena kebaikan tumbuh dari hati yang ikhlas.",
      "Refleksi Ramadan",
    ],
    [
      "Perjalanan memperbaiki diri dimulai dari keberanian untuk mengakui kekurangan.",
      "Pengingat Ramadan",
    ],
    [
      "Semakin banyak bersyukur, semakin banyak hal baik yang dapat kita bagikan.",
      "Refleksi Ramadan",
    ],
    [
      "Jadikan Al-Qur’an bukan hanya bacaan, tetapi juga petunjuk dalam keseharian.",
      "Pengingat Ramadan",
    ],
    [
      "Ketenangan hadir ketika kita belajar menerima dan tetap berusaha.",
      "Refleksi Ramadan",
    ],
    [
      "Doa, usaha, dan tawakal adalah teman dalam setiap perjalanan.",
      "Pengingat Ramadan",
    ],
    [
      "Jangan biarkan kesibukan membuat kita lupa pada orang-orang yang membutuhkan perhatian.",
      "Refleksi Ramadan",
    ],
    [
      "Malam yang tenang bisa menjadi ruang terbaik untuk berbicara kepada Allah.",
      "Pengingat Ramadan",
    ],
    [
      "Teruslah berbuat baik, bahkan ketika tidak ada yang melihat.",
      "Refleksi Ramadan",
    ],
    [
      "Semoga kebiasaan baik yang tumbuh di Ramadan tetap hidup setelahnya.",
      "Pengingat Ramadan",
    ],
  ];

  const formatDate = (date, options) =>
    new Intl.DateTimeFormat("id-ID", options).format(date);
  const dateForDay = (day) =>
    new Date(RAMADAN_START.getTime() + (day - 1) * DAY_MS);
  const todayUTC = () => {
    const now = new Date();
    return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  };
  const ramadanEnd = RAMADAN_START.getTime() + (RAMADAN_DAYS - 1) * DAY_MS;
  const today = todayUTC();
  let selectedDay =
    today >= RAMADAN_START.getTime() && today <= ramadanEnd
      ? Math.floor((today - RAMADAN_START.getTime()) / DAY_MS) + 1
      : 1;

  function renderCalendar() {
    calendarRoot.innerHTML = "";
    const firstWeekday = (RAMADAN_START.getUTCDay() + 6) % 7;
    for (let blank = 0; blank < firstWeekday; blank += 1) {
      const spacer = document.createElement("span");
      spacer.className = "calendar-empty";
      spacer.setAttribute("aria-hidden", "true");
      calendarRoot.appendChild(spacer);
    }

    for (let day = 1; day <= RAMADAN_DAYS; day += 1) {
      const date = dateForDay(day);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.dataset.ramadanDay = String(day);
      button.setAttribute(
        "aria-label",
        `${day} Ramadan 1448 H, ${formatDate(date, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`,
      );
      button.innerHTML = `<strong>${day}</strong><small>${formatDate(date, { day: "numeric", month: "short", timeZone: "UTC" })}</small>`;
      if (day === selectedDay) button.classList.add("is-selected");
      if (today === date.getTime()) {
        button.classList.add("is-today");
        button.setAttribute("aria-current", "date");
      }
      if (day === 17) button.classList.add("is-special");
      button.addEventListener("click", () => selectDay(day));
      calendarRoot.appendChild(button);
    }
    selectDay(selectedDay);
  }

  function selectDay(day) {
    selectedDay = day;
    calendarRoot.querySelectorAll(".calendar-day").forEach((button) => {
      const active = Number(button.dataset.ramadanDay) === day;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const date = dateForDay(day);
    document.getElementById("calendar-selected-day").textContent = String(
      day,
    ).padStart(2, "0");
    document.getElementById("calendar-selected-hijri").textContent =
      `${day} Ramadan 1448 H`;
    document.getElementById("calendar-selected-gregorian").textContent =
      formatDate(date, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
  }

  function quoteIndexForToday() {
    if (today >= RAMADAN_START.getTime() && today <= ramadanEnd) {
      return (
        Math.floor((today - RAMADAN_START.getTime()) / DAY_MS) % quotes.length
      );
    }
    return Math.floor(today / DAY_MS) % quotes.length;
  }

  function renderQuote(index) {
    const [quote, attribution] =
      quotes[(index + quotes.length) % quotes.length];
    quoteElement.textContent = quote;
    document.getElementById("ramadan-quote-attribution").textContent =
      `— ${attribution}`;
    const dateLabel =
      today >= RAMADAN_START.getTime() && today <= ramadanEnd
        ? `${selectedDay} Ramadan 1448 H`
        : formatDate(new Date(), {
            day: "numeric",
            month: "long",
            year: "numeric",
          });
    document.getElementById("ramadan-quote-date").textContent =
      `QUOTE OF THE DAY · ${dateLabel}`;
  }

  function currentQuoteText() {
    return `${quoteElement.textContent}\n${document.getElementById("ramadan-quote-attribution").textContent}`;
  }

  document.getElementById("quote-copy")?.addEventListener("click", async () => {
    const feedback = document.getElementById("quote-feedback");
    try {
      await navigator.clipboard.writeText(currentQuoteText());
      feedback.textContent = "Kutipan berhasil disalin.";
    } catch {
      feedback.textContent = "Fitur salin tidak tersedia di browser ini.";
    }
  });

  document.getElementById("quote-share")?.addEventListener("click", () => {
    const text = encodeURIComponent(
      `${currentQuoteText()}\n\n#RamadanSuara2027`,
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  });

  renderCalendar();
  renderQuote(quoteIndexForToday());
})();
