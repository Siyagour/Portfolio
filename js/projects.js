import { projectsData } from "../data/projects.js";

const orbit = document.querySelector(".phase-choices");
const modal = document.querySelector("#project-modal");
const content = document.querySelector("#project-content");
const cornerMoon = modal.querySelector(".phase-moon");
const openButton = document.querySelector(".orbit-open");
let selected;

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function selectProject(project) {
  selected = project;
  document.querySelector("#preview-category").textContent = project.category;
  document.querySelector("#preview-role").textContent = project.roles.join(" · ");
  document.querySelector("#preview-name").textContent = project.title;
  document.querySelector("#preview-description").textContent = project.preview;
  for (const button of orbit.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.projectId === project.id));
  }
}

for (const project of projectsData) {
  const button = element("button", "");
  button.type = "button";
  button.dataset.projectId = project.id;
  const moon = element("span", "");
  moon.className = "phase-moon";
  moon.dataset.phase = project.phaseOrder;
  moon.setAttribute("aria-hidden", "true");
  button.append(moon, element("span", project.title.split(" (")[0]));
  button.addEventListener("click", () => selectProject(project));
  orbit.append(button);
}
selectProject(projectsData.find(project => project.id === "satquery-ai"));

function projectLink(link) {
  const anchor = element("a", link.label + " ↗");
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  return anchor;
}

function showDetails(project) {
  cornerMoon.dataset.phase = project.phaseOrder;
  content.replaceChildren();
  if (project.screenshot) {
    const image = document.createElement("img");
    image.alt = project.screenshotAlt || project.title;
    image.onerror = () => image.remove();
    image.src = project.screenshot;
    content.append(image);
  }

  const heading = element("h3", project.title);
  heading.id = "project-title";
  content.append(heading);
  if (project.preview) content.append(element("p", project.preview));

  function addSection(title, ...items) {
    const nodes = items.filter(Boolean);
    if (!nodes.length) return;
    const section = document.createElement("section");
    section.append(element("h4", title), ...nodes);
    content.append(section);
  }

  const paragraph = text => text && element("p", text);
  addSection("Result", paragraph(project.achievement), paragraph(project.status));

  const highlights = document.createElement("ul");
  for (const item of project.highlights.filter(Boolean)) highlights.append(element("li", item));
  addSection("My role", paragraph(project.roles.join(" · ")), paragraph(project.team),
    highlights.childElementCount && highlights);

  addSection("How it was built", paragraph(project.summary), paragraph(project.stack.join(" · ")),
    project.datasets && paragraph("Data sources: " + project.datasets));

  const links = project.links.filter(link => link.url && link.label);
  if (links.length) {
    const group = document.createElement("div");
    group.className = "project-links";
    group.append(...links.map(projectLink));
    addSection("Links", group);
  }
}

openButton.addEventListener("click", () => {
  showDetails(selected);
  modal.showModal();
  content.scrollTop = 0;
});

modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
