(() => {
  "use strict";

  const filterBar = document.getElementById("filtros");
  const search = document.getElementById("busca");
  const yearSelect = document.getElementById("ano");
  const themeSelect = document.getElementById("tema");
  const result = document.getElementById("resultado");
  const clear = document.getElementById("limpar");
  const years = Array.from(document.querySelectorAll(".year"));
  const records = Array.from(document.querySelectorAll(".record"));
  const fold = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const words = new Map(records.map((item) => [item, fold([item.dataset.year, item.textContent].join(" "))]));

  function filter() {
    const terms = fold(search.value.trim()).split(/\s+/).filter(Boolean);
    const active = Boolean(terms.length || yearSelect.value || themeSelect.value);
    let visible = 0;
    for (const item of records) {
      const match = (!yearSelect.value || item.dataset.year === yearSelect.value)
        && (!themeSelect.value || item.dataset.theme === themeSelect.value)
        && terms.every((term) => words.get(item).includes(term));
      item.hidden = !match;
      if (match) visible += 1;
    }
    for (const year of years) {
      const count = year.querySelectorAll(".record:not([hidden])").length;
      year.hidden = count === 0;
      year.querySelector(".year-count").textContent = count + (count === 1 ? " registro" : " registros");
      year.open = active && count > 0;
    }
    clear.hidden = !active;
    if (visible === 0) {
      result.textContent = "Nenhum registro encontrado. Experimente outro termo ou limpe os filtros.";
    } else {
      result.textContent = active
        ? visible + (visible === 1 ? " registro encontrado." : " registros encontrados.")
        : records.length + " registros. Selecione um ano para consultar as fichas.";
    }
  }
  filterBar.hidden = false;
  filterBar.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", filter);
  yearSelect.addEventListener("change", filter);
  themeSelect.addEventListener("change", filter);
  function resetFilters() {
    filterBar.reset();
    filter();
  }
  clear.addEventListener("click", () => { resetFilters(); search.focus(); });
  filter();

  function revealRecord() {
    const id = window.location.hash.slice(1);
    const item = document.getElementById(id);
    if (!item || !item.classList.contains("record")) return;
    if (item.hidden) resetFilters();
    item.closest(".year").open = true;
    item.open = true;
    requestAnimationFrame(() => {
      item.scrollIntoView({ block: "start" });
      item.querySelector("summary").focus({ preventScroll: true });
    });
  }
  window.addEventListener("hashchange", revealRecord);
  document.querySelectorAll("[data-ficha]").forEach((link) => {
    link.addEventListener("click", () => {
      if (link.hash === window.location.hash) revealRecord();
    });
  });
  revealRecord();

  const machinePhoto = document.getElementById("foto-equipamento");
  const machineLink = machinePhoto.closest("a");
  const machineCaption = document.getElementById("legenda-equipamento");
  const machines = Array.from(document.querySelectorAll(".machine"));
  machines.forEach((item) => item.addEventListener("toggle", () => {
    if (!item.open) return;
    machines.forEach((other) => { if (other !== item) other.open = false; });
    machinePhoto.src = item.dataset.image;
    machinePhoto.alt = item.dataset.alt;
    machineLink.href = item.dataset.image;
    machineLink.dataset.caption = item.dataset.caption;
    machineLink.dataset.credit = item.dataset.credit;
    machineLink.setAttribute("aria-label", "Ampliar foto. " + item.dataset.caption);
    machineCaption.textContent = item.dataset.caption;
  }));

  const lightbox = document.getElementById("ampliacao");
  const enlarged = document.getElementById("foto-ampliada");
  const caption = document.getElementById("legenda-ampliada");
  const credit = document.getElementById("credito-ampliado");
  const closePhoto = document.getElementById("fechar-foto");
  let lastPhoto = null;
  document.querySelectorAll(".zoom").forEach((link) => link.addEventListener("click", (event) => {
    if (typeof lightbox.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastPhoto = link;
    enlarged.src = link.href;
    enlarged.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.caption;
    credit.textContent = link.dataset.credit;
    lightbox.showModal();
    closePhoto.focus();
  }));
  closePhoto.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("close", () => { if (lastPhoto) lastPhoto.focus({ preventScroll: true }); });

  const stage = document.getElementById("palco-3d");
  const start = document.getElementById("iniciar-visita");
  const stop = document.getElementById("encerrar-visita");
  start.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (stage.querySelector("iframe")) return;
    const frame = document.createElement("iframe");
    frame.title = "Modelo interativo do Laboratório IFMaker de Frederico Westphalen";
    frame.allowFullscreen = true;
    frame.src = start.href;
    stage.querySelector("img").hidden = true;
    start.hidden = true;
    stage.append(frame);
    stop.hidden = false;
    frame.focus();
  });
  stop.addEventListener("click", () => {
    stage.querySelector("iframe")?.remove();
    stage.querySelector("img").hidden = false;
    start.hidden = false;
    stop.hidden = true;
    start.focus();
  });
})();
