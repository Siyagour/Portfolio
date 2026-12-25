import { skillsData } from "../data/skills.js";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function prepareDrawing(drawing, art) {
  let timer;
  function play() {
    clearTimeout(timer);
    drawing.classList.remove("is-playing");
    // Restart even if a tap arrives during the previous one-shot effect.
    void drawing.offsetWidth;
    drawing.classList.add("is-playing");
    timer = setTimeout(() => drawing.classList.remove("is-playing"), 1800);
  }

  drawing.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" && !reducedMotion.matches) play();
  });
  drawing.addEventListener("focus", () => {
    if (drawing.matches(":focus-visible") && !reducedMotion.matches) play();
  });
  drawing.addEventListener("click", play);

  if (!reducedMotion.matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!reducedMotion.matches) play();
    }, { threshold: .5 });
    art.addEventListener("load", () => observer.observe(drawing), { once: true });
  }
}

export function renderSkillsIndex() {
  const mount = document.querySelector("#skills-mount");
  const details = document.querySelector("#skill-details").content;
  const rows = skillsData.categories.map(category => {
    const row = document.createElement("div");
    row.className = "kit-row";

    const heading = document.createElement("h3");
    const drawing = document.createElement("button");
    drawing.type = "button";
    drawing.className = "kit-drawing";
    drawing.dataset.art = category.illustration;
    drawing.setAttribute("aria-label", "Replay " + category.illustration + " detail");
    const frame = document.createElement("span");
    frame.className = "kit-frame";
    frame.setAttribute("aria-hidden", "true");
    const art = document.createElement("img");
    art.src = "assets/images/skills-" + category.illustration + ".webp";
    art.alt = "";
    art.loading = "lazy";
    const layer = details.querySelector(`[data-art="${category.illustration}"]`);
    frame.append(art, layer.cloneNode(true));
    drawing.append(frame);
    prepareDrawing(drawing, art);
    heading.append(drawing, category.title);

    const inventory = document.createElement("div");
    const list = document.createElement("ul");
    list.className = "kit-skills";
    list.setAttribute("aria-label", category.title);
    for (const skill of category.skills) {
      const item = document.createElement("li");
      item.textContent = skill;
      list.append(item);
    }
    inventory.append(list);
    if (category.caption) {
      const note = document.createElement("p");
      note.className = "kit-note";
      note.textContent = category.caption;
      inventory.append(note);
    }
    const projects = document.createElement("div");
    projects.className = "kit-projects";
    const label = document.createElement("span");
    label.textContent = "Used in";
    projects.append(label);
    for (const id of category.usedIn) {
      const moon = document.querySelector(`#projects button[data-project-id="${id}"]`);
      if (!moon) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = moon.querySelector(".phase-name").textContent;
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "project-modal");
      button.addEventListener("click", () => moon.click());
      projects.append(button);
    }
    row.append(heading, inventory, projects);
    return row;
  });
  mount.replaceChildren(...rows);
}

renderSkillsIndex();
