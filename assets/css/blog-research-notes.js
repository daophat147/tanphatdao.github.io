/* Research Notes: topic filtering and search without external dependencies. */
(function () {
  "use strict";

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function matches(cardTopic, cardText, topic, query) {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return (topic === "all" || cardTopic === topic) && terms.every((term) => cardText.includes(term));
  }

  function init() {
    const root = document.getElementById("td-research-notes");
    if (!root) return;
    const controls = root.querySelector("#td-notes-controls");
    if (!controls) return;
    const search = root.querySelector("#td-notes-search");
    const result = root.querySelector("#td-notes-result");
    const empty = root.querySelector("#td-notes-empty");
    const cards = Array.from(root.querySelectorAll(".td-notes-card"));
    const buttons = Array.from(root.querySelectorAll(".td-notes-filter"));
    const records = cards.map((card) => ({
      card,
      topic: card.dataset.noteTopic,
      text: normalize(card.textContent + " " + (card.dataset.noteTags || "")),
    }));
    let activeTopic = "all";

    function update() {
      let count = 0;
      records.forEach((record) => {
        const show = matches(record.topic, record.text, activeTopic, search.value);
        record.card.hidden = !show;
        if (show) count++;
      });
      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filterTopic === activeTopic));
      });
      result.textContent = count + " of " + records.length + (records.length === 1 ? " article" : " articles");
      empty.hidden = count > 0;
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeTopic = button.dataset.filterTopic;
        if (activeTopic === "all") search.value = "";
        update();
      });
    });
    search.addEventListener("input", update);
    controls.hidden = false;
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
