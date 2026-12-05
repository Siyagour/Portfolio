import { projectsData } from "../data/projects.js";

const orbit = document.querySelector(".phase-choices");
const modal = document.querySelector("#project-modal");
const content = document.querySelector("#computer-content");
const screen = modal.querySelector(".computer-screen");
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
  for (const button of orbit.children) {
    button.setAttribute("aria-pressed", String(button.dataset.projectId === project.id));
  }
}

for (const project of projectsData) {
  const button = element("button", "");
  button.type = "button";
  button.dataset.projectId = project.id;
  const moon = element("span", "");
  moon.className = "phase-moon";
  moon.setAttribute("aria-hidden", "true");
  const phase = element("small", project.phaseName);
  button.append(moon, phase, element("span", project.title.split(" (")[0]));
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
  const heading = element("h3", project.title);
  heading.id = "computer-title";
  const subtitle = element("p", project.preview);
  subtitle.className = "screen-deck";
  const phase = element("p", project.phaseName + " / " + project.status);
  phase.className = "screen-status";

  const overview = element("div", "");
  overview.append(element("p", project.tagline));
  if (project.achievement) {
    const result = element("p", project.achievement);
    result.className = "project-result";
    overview.append(result);
  }
  if (project.links.length) {
    const links = element("div", "");
    links.className = "screen-links";
    links.append(...project.links.map(projectLink));
    overview.append(links);
  }

  const role = element("div", "");
  role.append(element("strong", project.roles.join(" · ")));
  if (project.team) role.append(element("p", project.team));
  const highlights = element("ul", "");
  for (const item of project.highlights) highlights.append(element("li", item));
  role.append(highlights);

  const build = element("div", "");
  build.append(element("strong", project.category), element("p", project.summary));
  if (project.stack.length) build.append(element("p", project.stack.join(" · ")));
  if (project.datasets) build.append(element("p", "Data sources: " + project.datasets));

  const navigation = element("fieldset", "");
  navigation.className = "screen-pages";
  const legend = element("legend", "Project pages");
  legend.className = "visually-hidden";
  navigation.append(legend);
  const page = element("div", "");
  page.className = "screen-page";
  for (const [label, body] of [["Overview", overview], ["My role", role], ["The build", build]]) {
    const control = element("label", "");
    const option = document.createElement("input");
    option.type = "radio";
    option.name = "project-page";
    option.checked = body === overview;
    option.addEventListener("change", () => page.replaceChildren(body));
    control.append(option, element("span", label));
    navigation.append(control);
  }
  page.append(overview);
  content.replaceChildren(phase, heading, subtitle, navigation, page);
}

openButton.addEventListener("click", () => {
  showDetails(selected);
  modal.showModal();
  screen.scrollTop = 0;
});

modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
