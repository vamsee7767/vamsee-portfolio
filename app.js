const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".capability-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filters.forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });

    cards.forEach((card) => {
      const isVisible = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !isVisible);
    });
  });
});

filters.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});
