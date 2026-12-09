// Bagian loading sementara ini dihapus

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
