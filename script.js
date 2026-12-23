const filterButtons = document.querySelectorAll(".event-filter");
const eventCards = document.querySelectorAll(".event-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    eventCards.forEach((card) => {
      const matchesCategory =
        selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !matchesCategory;
    });

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("is-active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

const familySearchInput = document.querySelector("#family-search-input");
const familyCards = document.querySelectorAll(".family-card");
const familySearchStatus = document.querySelector("#family-search-status");

familySearchInput.addEventListener("input", () => {
  const query = familySearchInput.value.trim().toLocaleLowerCase();
  let matchingCards = 0;

  familyCards.forEach((card) => {
    const memberName = card.querySelector("h3").textContent.trim().toLocaleLowerCase();
    const matchesName = memberName.includes(query);
    card.hidden = !matchesName;
    if (matchesName) matchingCards += 1;
  });

  familySearchStatus.hidden = matchingCards > 0;
});
