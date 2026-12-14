"use strict";

const citations = {
  enhancement: {
    note: "Published in Digital Signal Processing, Volume 174, article 105987.",
    text: `@article{jiang2026lightweight,
  title = {Lightweight speech enhancement with state-space model and depthwise separable convolution},
  author = {Jiang, Chen and Gao, Dai and Wang, Sirui and Zou, Chengxuan and Liu, Jie},
  journal = {Digital Signal Processing},
  volume = {174},
  pages = {105987},
  year = {2026},
  doi = {10.1016/j.dsp.2026.105987}
}`
  },
  noiselora: {
    note: "Published in Interspeech 2026, pp. 414–418.",
    text: `@inproceedings{gao26_interspeech,
  title = {{NoiseLoRA-SV}: Hierarchical Noise-Conditioned Adaptation with Embedding Distillation for Robust Speaker Verification},
  author = {Gao, Dai and Jiang, Chen and Liu, Sizhe and Zhang, Peng},
  booktitle = {Interspeech 2026},
  year = {2026},
  pages = {414--418},
  doi = {10.21437/Interspeech.2026-64},
  issn = {2958-1796},
  url = {https://www.isca-archive.org/interspeech_2026/gao26_interspeech.html}
}`
  }
};

const dialog = document.getElementById("citation-dialog");
const citationText = document.getElementById("citation-text");
const copyStatus = document.querySelector(".copy-status");
const copyButton = document.getElementById("copy-citation");

document.querySelectorAll("[data-citation]").forEach(button => {
  button.addEventListener("click", () => {
    const citation = citations[button.dataset.citation];
    citationText.textContent = citation.text;
    document.getElementById("citation-note").textContent = citation.note;
    copyStatus.textContent = "";
    dialog.showModal();
    copyButton.focus();
  });
});

document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citationText.textContent);
    copyStatus.textContent = "BibTeX copied to clipboard.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citationText);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "Text selected. Press Ctrl+C (or ⌘C) to copy.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// Publication filter and archive adapted from w-r-s/w-r-s.github.io.
    (() => {
      const list = document.querySelector('#news > .updates');
      const archive = document.getElementById('news-archive');
      const fullList = archive.querySelector('.updates');
      const month = item => item.querySelector('time')?.dateTime || '';
      const entries = Array.from(list.children).sort((a, b) => month(b).localeCompare(month(a)));
      list.replaceChildren(...entries);
      document.getElementById('all-news').addEventListener('click', () => {
        fullList.replaceChildren(...entries.map(item => {
          const clone = item.cloneNode(true);
          clone.querySelector('.celebrate-button')?.remove();
          return clone;
        }));
        archive.showModal();
        fullList.scrollTop = 0;
      });
      archive.querySelector('button').addEventListener('click', () => archive.close());
      archive.addEventListener('click', event => {
        if (event.target === archive) archive.close();
      });
    })();
document.addEventListener('DOMContentLoaded', function() {
  const rows = Array.from(document.querySelectorAll('tr[data-tags]'));
  const filter = document.getElementById('tagFilter');
  const toggleRow = document.getElementById('publicationToggleRow');
  const toggle = document.getElementById('publicationToggle');
  const maxVisible = 5;
  let activeTag = 'all';
  let expanded = false;

  document.querySelectorAll('.tag-btn').forEach(function(btn) {
    const tag = btn.dataset.tag;
    const count = tag === 'all' ? rows.length : rows.filter(function(row) {
      return row.dataset.tags.split(',').includes(tag);
    }).length;
    btn.insertAdjacentHTML('beforeend', '<span class="tag-count">' + count + '</span>');
  });

  function updatePublications() {
    const matchingRows = rows.filter(function(row) {
      return activeTag === 'all' || row.dataset.tags.split(',').includes(activeTag);
    });

    rows.forEach(function(row) {
      row.style.display = 'none';
    });
    matchingRows.forEach(function(row, index) {
      if (expanded || index < maxVisible) row.style.display = '';
    });

    const hasMore = matchingRows.length > maxVisible;
    toggleRow.style.display = hasMore ? '' : 'none';
    toggle.textContent = expanded
      ? 'Show fewer publications'
      : 'Show ' + (matchingRows.length - maxVisible) + ' more publication' + (matchingRows.length - maxVisible === 1 ? '' : 's');
    toggle.setAttribute('aria-expanded', String(expanded));
    filter.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tag === activeTag)));
    document.dispatchEvent(new Event('papers-changed'));
  }

  filter.addEventListener('click', function(e) {
    const btn = e.target.closest('.tag-btn');
    if (!btn) return;
    document.querySelectorAll('.tag-btn').forEach(function(item) {
      item.classList.remove('active');
    });
    btn.classList.add('active');
    activeTag = btn.dataset.tag;
    expanded = false;
    updatePublications();
    const linkedRow = rows.find(row => row.id === location.hash.slice(1));
    if (linkedRow?.style.display === 'none') {
      history.replaceState(history.state, '', '#research-heading');
    }
  });

  toggle.addEventListener('click', function() {
    expanded = !expanded;
    updatePublications();
  });

  updatePublications();
  window.addEventListener('hashchange', () => {
    const row = rows.find(item => item.id === location.hash.slice(1));
    if (row?.style.display !== 'none') return;
    filter.querySelector('[data-tag="all"]').click();
    row.scrollIntoView();
  });
});
document.querySelector("#news").addEventListener("click", event => {
  if (!event.target.closest("a[href^='#']")) return;
  document.getElementById("news-archive").close();
  document.querySelector('[data-tag="all"]').click();
});

const topButton = document.getElementById("backToTop");
topButton.addEventListener("click", () => {
  if (location.hash) history.replaceState(history.state, "", "#about");
  window.scrollTo({top:0,behavior:reducedMotion.matches?"instant":"smooth"});
});
function syncTopButton() { topButton.classList.toggle("visible", window.scrollY > 300); }
window.addEventListener("scroll", syncTopButton, {passive:true});
syncTopButton();

const toast = document.getElementById("toast");
let toastTimer;
async function copyProfile(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1900);
  } catch {
    window.prompt("Copy text",text);
  }
}
document.querySelector("#email-copy").addEventListener("click", event => {
  event.preventDefault();
  copyProfile(event.currentTarget.href.slice(7), "Email copied");
});
document.querySelector("#astronaut-btn").addEventListener("click", () => {
  const intro = [...document.querySelectorAll(".biography p")].map(node => node.textContent.replace(/\s+/g," ").trim());
  copyProfile(["Chen Jiang",...intro].join("\n\n"), "Biography copied");
});

const newsSection = document.getElementById("news");
const celebrateButtons = [...document.querySelectorAll(".celebrate-button")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let celebrationRunning = false;

function celebrate(button) {
  if (celebrationRunning || document.hidden) return;
  celebrationRunning = true;
  button.classList.add("is-celebrating");

  const finish = () => {
    button.classList.remove("is-celebrating");
    celebrationRunning = false;
  };
  if (reducedMotion.matches || typeof Element.prototype.animate !== "function") {
    window.setTimeout(finish, 700);
    return;
  }

  const layer = document.createElement("div");
  layer.className = "celebration-layer";
  layer.setAttribute("aria-hidden", "true");
  newsSection.append(layer);

  const bounds = layer.getBoundingClientRect();
  const origin = button.getBoundingClientRect();
  const x = origin.left + origin.width / 2 - bounds.left;
  const y = origin.top + origin.height / 2 - bounds.top;
  const colors = ["#ffb627", "#368bfa", "#ff645b", "#16b995", "#a779f5"];
  const animations = [];

  for (let burst = 0; burst < 3; burst += 1) {
    for (let index = 0; index < 16; index += 1) {
      const particle = document.createElement("i");
      particle.className = "firework-particle";
      particle.style.left = `${x - 14 - burst * 26}px`;
      particle.style.top = `${y - 8 - burst * 10}px`;
      particle.style.setProperty("--spark-color", colors[(index + burst) % colors.length]);
      layer.append(particle);

      const angle = (index / 16) * Math.PI * 2;
      const distance = 14 + Math.random() * 10 + burst * 5;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const animation = particle.animate([
        { transform: "translate(-50%, -50%) scale(0.4)", opacity: 0 },
        { opacity: 0.9, offset: 0.12 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.8)`, opacity: 0.7, offset: 0.65 },
        { transform: `translate(${dx * 1.2}px, ${dy + 20}px) scale(0.2)`, opacity: 0 }
      ], {
        duration: 950,
        delay: burst * 190,
        easing: "cubic-bezier(.15,.55,.4,1)",
        fill: "both"
      });
      animations.push(animation);
    }
  }

  const stopAnimation = () => {
    if (reducedMotion.matches) animations.forEach(animation => animation.cancel());
  };
  reducedMotion.addEventListener("change", stopAnimation);
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    reducedMotion.removeEventListener("change", stopAnimation);
    layer.remove();
    finish();
  });
}

celebrateButtons.forEach(button => button.addEventListener("click", () => celebrate(button)));
