(() => {
  "use strict";

  const initializeYearFilters = () => {
    const filters = document.getElementById("publication-year-filters");
    const paperList = document.getElementById("paper-list");
    const status = document.getElementById("publication-filter-status");

    if (!filters || !paperList || !status) return;

    const buttons = filters.querySelectorAll("button[data-filter-year]");
    const yearGroups = paperList.querySelectorAll("section.paper-year[data-year]");

    if (!buttons.length || !yearGroups.length) return;

    const selectYear = (year) => {
      let publicationCount = 0;

      yearGroups.forEach((group) => {
        const isVisible = group.dataset.year === year;
        group.hidden = !isVisible;

        if (isVisible) publicationCount += group.querySelectorAll(".paper").length;
      });

      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filterYear === year));
      });

      paperList.classList.add("is-filtered");

      const publicationLabel = publicationCount === 1 ? "publication" : "publications";
      status.textContent = `${publicationCount} ${publicationLabel} from ${year}`;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => selectYear(button.dataset.filterYear));
    });

    selectYear(buttons[0].dataset.filterYear);
    filters.hidden = false;
    status.hidden = false;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeYearFilters, { once: true });
  } else {
    initializeYearFilters();
  }
})();
