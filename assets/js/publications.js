(() => {
  "use strict";

  const initializeTopicFilters = () => {
    const filters = document.getElementById("publication-topic-filters");
    const paperList = document.getElementById("paper-list");
    const status = document.getElementById("publication-filter-status");

    if (!filters || !paperList || !status) return;

    const buttons = filters.querySelectorAll("button[data-filter-topic]");
    const topicGroups = paperList.querySelectorAll("section.paper-topic[data-topic]");

    if (!buttons.length || !topicGroups.length) return;

    const selectTopic = (topic) => {
      let publicationCount = 0;

      topicGroups.forEach((group) => {
        const isVisible = group.dataset.topic === topic;
        group.hidden = !isVisible;

        if (isVisible) publicationCount += group.querySelectorAll(".paper").length;
      });

      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filterTopic === topic));
      });

      paperList.classList.add("is-filtered");

      const publicationLabel = publicationCount === 1 ? "publication" : "publications";
      status.textContent = `${publicationCount} ${publicationLabel} in ${topic}`;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => selectTopic(button.dataset.filterTopic));
    });

    selectTopic(buttons[0].dataset.filterTopic);
    filters.hidden = false;
    status.hidden = false;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeTopicFilters, { once: true });
  } else {
    initializeTopicFilters();
  }
})();
