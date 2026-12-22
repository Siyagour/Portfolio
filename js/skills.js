import { skillsData } from "../data/skills.js";

export function renderSkillsIndex() {
  const mount = document.querySelector("#skills-mount");
  const choices = document.createElement("fieldset");
  choices.className = "kit-choices";
  const legend = document.createElement("legend");
  legend.className = "visually-hidden";
  legend.textContent = "Choose a skill category";
  choices.append(legend);

  const panel = document.createElement("div");
  panel.className = "kit-panel";
  panel.setAttribute("aria-live", "polite");
  function display(category) {
    const story = document.createElement("p");
    story.className = "kit-example";
    story.textContent = category.example;
    const list = document.createElement("ul");
    list.className = "kit-skills";
    list.setAttribute("aria-label", category.title);
    for (const skill of category.skills) {
      const item = document.createElement("li");
      item.textContent = skill;
      list.append(item);
    }
    const inventory = document.createElement("div");
    inventory.append(list);
    if (category.caption) {
      const note = document.createElement("p");
      note.className = "kit-note";
      note.textContent = category.caption;
      inventory.append(note);
    }
    const projects = document.createElement("div");
    projects.className = "kit-projects";
    const heading = document.createElement("span");
    heading.textContent = "Used in";
    projects.append(heading);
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
    if (projects.childElementCount > 1) inventory.append(projects);
    panel.replaceChildren(story, inventory);
  }

  for (const [index, category] of skillsData.categories.entries()) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "skill-category";
    input.checked = index === 0;
    input.addEventListener("change", () => display(category));
    const item = document.createElement("span");
    item.className = "kit-item";
    const art = document.createElement("img");
    art.src = "assets/images/skills-" + category.illustration + ".webp";
    art.alt = "";
    art.loading = "lazy";
    const name = document.createElement("span");
    name.textContent = category.title;
    item.append(art, name);
    label.append(input, item);
    choices.append(label);
  }
  display(skillsData.categories[0]);
  mount.replaceChildren(choices, panel);
}

renderSkillsIndex();
