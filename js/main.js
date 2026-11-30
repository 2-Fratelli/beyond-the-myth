document.addEventListener("DOMContentLoaded", () => {
  // Keep the second experience inactive until its destination page is ready.
  document.querySelectorAll("[data-coming-soon='true']").forEach(card => {
    card.addEventListener("click", event => {
      event.preventDefault();
      const label = card.querySelector(".coming-soon");
      if (label) {
        label.classList.remove("pulse");
        void label.offsetWidth;
        label.classList.add("pulse");
      }
      alert("The Virtual museum (Game) experience is coming soon.");
    });
  });
});