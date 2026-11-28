/* DATA PROJECT DAN TALENTS */

const detailFoto = {
  dance: {
    judul: "Dance Competition",
    isi: "Sertifikat dance menjadi salah satu bentuk apresiasi atas pengalaman dan partisipasiku dalam dunia tari. Dari pengalaman ini, aku belajar mengembangkan kemampuan, meningkatkan kepercayaan diri, serta menghargai proses dan kerja keras dalam setiap penampilan.",
  },

  toeic: {
    judul: "TOEIC Certificate",
    isi: "Sertifikat TOEIC menjadi salah satu bukti dari proses belajarku dalam mengembangkan kemampuan bahasa Inggris, khususnya listening dan reading.",
  },

  figma: {
    judul: "UI/UX Design",
    isi: "Figma merupakan salah satu tools yang aku gunakan untuk belajar desain UI/UX. Melalui Figma, aku belajar membuat desain tampilan aplikasi, mengatur layout, memilih warna, serta menyusun elemen agar terlihat menarik dan mudah digunakan.",
  },

  workshop: {
    judul: "Node JS & Prisma Workshop",
    isi: "Pengalaman mengikuti workshop untuk mengenal Node.js dan Prisma serta mempelajari dasar pengembangan aplikasi.",
  },

  basket: {
    judul: "Basketball",
    isi: "Basket merupakan salah satu olahraga yang aku sukai. Melalui basket, aku belajar tentang kerja sama tim, kedisiplinan, fokus, dan sportivitas. Selain itu, basket juga menjadi kesempatan untuk mengembangkan kemampuan diri dan mencoba hal-hal baru.",
  },

  danceTalent: {
    judul: "Dance",
    isi: "Lomba dance menjadi salah satu pengalaman berharga bagiku untuk mengembangkan bakat dan kreativitas. Melalui kegiatan ini, aku belajar tentang kekompakan, kepercayaan diri, kedisiplinan, serta kerja sama dalam sebuah tim.",
  },
};

/* MODAL */

function bukaModal(nama, kartu) {
  const modal = document.getElementById("detailModal");
  const judul = document.getElementById("judulModal");
  const isi = document.getElementById("isiModal");

  const data = detailFoto[nama];

  if (!data || !modal || !judul || !isi) return;

  judul.textContent = data.judul;
  isi.textContent = data.isi;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");

  document.querySelectorAll(".item-card").forEach(function (item) {
    item.classList.remove("selected-glow");
  });

  if (kartu) {
    kartu.classList.add("selected-glow");
  }
}

function tutupModal() {
  const modal = document.getElementById("detailModal");

  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");

  document.querySelectorAll(".item-card").forEach(function (item) {
    item.classList.remove("selected-glow");
  });
}

/* TUTUP MODAL DENGAN KLIK DI LUAR */

const modal = document.getElementById("detailModal");

if (modal) {
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      tutupModal();
    }
  });
}

/* TUTUP MODAL DENGAN TOMBOL ESCAPE */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    tutupModal();
  }
});

/* EFEK 3D ABOUT ME */

const profileCard = document.getElementById("profileCard");
const profileWrapper = document.querySelector(".profile-wrapper");

if (profileCard && profileWrapper) {
  profileWrapper.addEventListener("mousemove", function (event) {
    const rect = profileWrapper.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    profileCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  profileWrapper.addEventListener("mouseleave", function () {
    profileCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  });

  /* GERAK 3D PADA LAYAR SENTUH */
  profileWrapper.addEventListener(
    "touchmove",
    function (event) {
      const touch = event.touches[0];
      const rect = profileWrapper.getBoundingClientRect();

      const x = (touch.clientX - rect.left) / rect.width;
      const y = (touch.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 18;
      const rotateX = (0.5 - y) * 18;

      profileCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    },
    { passive: true },
  );

  profileWrapper.addEventListener("touchend", function () {
    profileCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  });
}

/* FOTO HOME BISA DITARIK */

const heroPhoto = document.getElementById("heroPhoto");

if (heroPhoto) {
  let sedangDitarik = false;
  let awalX = 0;
  let awalY = 0;
  let posisiX = 0;
  let posisiY = 0;

  heroPhoto.addEventListener("pointerdown", function (event) {
    sedangDitarik = true;

    awalX = event.clientX - posisiX;
    awalY = event.clientY - posisiY;

    heroPhoto.classList.add("dragging");
    heroPhoto.setPointerCapture(event.pointerId);
  });

  heroPhoto.addEventListener("pointermove", function (event) {
    if (!sedangDitarik) return;

    posisiX = event.clientX - awalX;
    posisiY = event.clientY - awalY;

    heroPhoto.style.transform = `translate(${posisiX}px, ${posisiY}px)`;
  });

  function berhentiDitarik() {
    sedangDitarik = false;
    heroPhoto.classList.remove("dragging");
  }

  heroPhoto.addEventListener("pointerup", berhentiDitarik);
  heroPhoto.addEventListener("pointercancel", berhentiDitarik);
  heroPhoto.addEventListener("lostpointercapture", berhentiDitarik);
}

/* SPARKLE SAAT DIKLIK */

document.addEventListener("click", function (event) {
  const sparkle = document.createElement("span");

  sparkle.className = "sparkle";
  sparkle.textContent = "✦";

  sparkle.style.left = event.clientX + "px";
  sparkle.style.top = event.clientY + "px";

  document.body.appendChild(sparkle);

  setTimeout(function () {
    sparkle.remove();
  }, 700);
});

/* CONTACT KE WHATSAPP */

const whatsappForm = document.getElementById("whatsappForm");

if (whatsappForm) {
  whatsappForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const gmail = document.getElementById("gmail").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !gmail || !pesan) {
      alert("Silakan lengkapi semua kolom terlebih dahulu.");
      return;
    }

    const nomorWhatsApp = "6285808645360";

    const isiPesan = "Halo, saya ingin menghubungi melalui portfolio.\n\n" + "Nama: " + nama + "\n" + "Gmail: " + gmail + "\n" + "Pesan: " + pesan;

    const linkWhatsApp = "https://wa.me/" + nomorWhatsApp + "?text=" + encodeURIComponent(isiPesan);

    window.open(linkWhatsApp, "_blank");
  });
}
