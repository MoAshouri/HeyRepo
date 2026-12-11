const links = [...document.querySelectorAll("nav a")];
const sections = links.map((link) => document.querySelector(link.hash));
const bar = document.querySelector("header");

// About and Contact can both fit on the last screen.
function updateLocation() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const reached = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top <= bar.offsetHeight + 40,
  );
  const active = atEnd ? (location.hash === "#about" ? 2 : 3) : Math.max(reached, 0);
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
["scroll", "resize", "hashchange", "pageshow"].forEach((event) =>
  window.addEventListener(event, updateLocation),
);

const views = document.querySelector(".views");
const projects = document.querySelector(".projects");
views.hidden = false;
views.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  projects.classList.toggle("list", button.dataset.view === "list");
  for (const item of views.children) item.setAttribute("aria-pressed", item === button);
});

// Without dialog support the original project links and descriptions stay in place.
const modal = document.querySelector("dialog");
if (typeof modal.showModal === "function") {
  for (const card of projects.children) {
    const source = card.querySelector("a");
    const delivery = card.querySelector(".delivery");
    const image = card.querySelector("img");
    const open = document.createElement("button");
    open.append(...source.childNodes);
    open.setAttribute("aria-haspopup", "dialog");
    source.replaceWith(open);
    delivery.hidden = true;
    open.addEventListener("click", () => {
      modal.querySelector("h2").textContent = open.textContent;
      modal.querySelector(".overview").textContent = card.querySelector("p").textContent;
      modal.querySelector(".contribution").textContent = delivery.textContent;
      modal.querySelector("a").href = source.href;
      modal.querySelector("img").src = image.src;
      modal.querySelector("img").alt = image.alt;
      modal.showModal();
      modal.scrollTop = 0;
    });
  }
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}

const hero = document.querySelector(".hero");
const art = hero.querySelector(".art");
const allowTilt = matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
hero.addEventListener("pointermove", (event) => {
  if (!allowTilt.matches) return;
  const box = art.getBoundingClientRect();
  const angle = (offset) => Math.min(8, Math.max(-8, offset * 12)) + "deg";
  art.style.setProperty("--ry", angle((event.clientX - box.left) / box.width - 0.5));
  art.style.setProperty("--rx", angle(0.5 - (event.clientY - box.top) / box.height));
});
hero.addEventListener("pointerleave", () => {
  art.style.removeProperty("--ry");
  art.style.removeProperty("--rx");
});
