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

function disclosure(label, nodes) {
  const details = document.createElement("details");
  details.append(element("summary", label), ...nodes);
  return details;
}

function showDetails(project) {
  const heading = element("h3", project.title);
  heading.id = "computer-title";
  const status = element("p", project.phaseName + " · " + project.status);
  status.className = "screen-status";
  content.replaceChildren(status, heading, element("p", project.tagline));
  const role = element("strong", project.roles.join(" · "));
  content.append(role);
  if (project.team) content.append(element("p", project.team));

  for (const link of project.links) {
    const anchor = element("a", link.label + " ↗");
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    if (link.type === "video") {
      const videoId = new URL(link.url).pathname.slice(1);
      const poster = document.createElement("img");
      poster.alt = "";
      poster.src = "https://i.ytimg.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
      poster.addEventListener("error", () => poster.remove());
      anchor.prepend(poster);
    }
    content.append(anchor);
  }

  const highlights = document.createElement("ul");
  for (const item of project.highlights) highlights.append(element("li", item));
  content.append(disclosure("My contribution", [highlights]));
  const overview = [element("p", project.summary), element("p", project.category)];
  if (project.stack.length) overview.push(element("p", project.stack.join(" · ")));
  if (project.datasets) overview.push(element("p", "Data sources: " + project.datasets));
  content.append(disclosure("How it works", overview));
  if (project.achievement) content.append(element("p", project.achievement));
}

openButton.addEventListener("click", () => {
  showDetails(selected);
  modal.showModal();
  screen.scrollTop = 0;
});

modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
