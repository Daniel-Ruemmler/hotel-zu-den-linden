
document.addEventListener("DOMContentLoaded", () => {
  // Mobiles Navigationsmenü
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "Schließen" : "Menü";
    });
  }

  // Aktuelle Jahreszahl im Footer
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Mindestdatum für Anreise: heute
  const arrival = document.querySelector("#arrival");
  const departure = document.querySelector("#departure");

  if (arrival) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    arrival.min = localDate;

    arrival.addEventListener("change", () => {
      if (departure) {
        departure.min = arrival.value;

        if (departure.value && departure.value <= arrival.value) {
          departure.value = "";
        }
      }
    });
  }
});
