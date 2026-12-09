// Ambil elemen overlay; script tetap aman jika halaman tidak memiliki loader.
const mediaLoader = document.getElementById("media-loader");

if (mediaLoader) {
  const mediaTasks = [];
  const backgroundUrls = new Set();

  // Tunggu gambar di HTML, dan lanjutkan juga jika sebuah gambar gagal dimuat.
  document.querySelectorAll("img").forEach((image) => {
    mediaTasks.push(
      new Promise((resolve) => {
        if (image.complete) {
          resolve();
          return;
        }

        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      })
    );
  });

  // Kumpulkan URL gambar latar dari CSS agar ikut dihitung oleh loader.
  document.querySelectorAll(".has-bg").forEach((element) => {
    const backgroundImage = window.getComputedStyle(element).backgroundImage;
    const urls = backgroundImage.matchAll(/url\(["']?(.*?)["']?\)/g);

    for (const match of urls) {
      backgroundUrls.add(new URL(match[1], document.baseURI).href);
    }
  });

  // Muat setiap gambar latar satu kali dan tambahkan ke daftar media yang ditunggu.
  backgroundUrls.forEach((url) => {
    mediaTasks.push(
      new Promise((resolve) => {
        const image = new Image();
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
        image.src = url;

        if (image.complete) {
          resolve();
        }
      })
    );
  });

  // Batas waktu mencegah overlay menutupi halaman jika suatu media macet.
  const hideLoader = () => mediaLoader.classList.add("is-hidden");
  const fallbackTimer = window.setTimeout(hideLoader, 12000);

  // Sembunyikan loader saat semua tugas selesai atau mengalami kegagalan.
  Promise.all(mediaTasks).then(() => {
    window.clearTimeout(fallbackTimer);
    hideLoader();
  });
}

const mobileReadMoreQuery = window.matchMedia("(max-width: 767px)");
const readMoreButtons = document.querySelectorAll(".read-more-button");

const updateMobileReadMore = () => {
  readMoreButtons.forEach((button) => {
    const target = document.getElementById(button.dataset.target);

    if (!target) {
      return;
    }

    if (!mobileReadMoreQuery.matches) {
      target.classList.remove("is-expanded");
      button.classList.remove("is-visible");
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Baca Selengkapnya";
      return;
    }

    const wasExpanded = target.classList.contains("is-expanded");
    target.classList.remove("is-expanded");
    button.setAttribute("aria-expanded", "false");
    button.textContent = "Baca Selengkapnya";

    window.requestAnimationFrame(() => {
      const needsExpansion = target.scrollHeight > target.clientHeight;
      button.classList.toggle("is-visible", needsExpansion);

      if (wasExpanded && needsExpansion) {
        target.classList.add("is-expanded");
        button.setAttribute("aria-expanded", "true");
        button.textContent = "Tutup";
      }
    });
  });
};

readMoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);

    if (!target) {
      return;
    }

    const isExpanded = target.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(isExpanded));
    button.textContent = isExpanded ? "Tutup" : "Baca Selengkapnya";
  });
});

let lastWidth = window.innerWidth;

window.addEventListener("load", updateMobileReadMore);
window.addEventListener("resize", () => {
  if (window.innerWidth === lastWidth) {
    return;
  }

  lastWidth = window.innerWidth;
  updateMobileReadMore();
});

window.requestAnimationFrame(updateMobileReadMore);
