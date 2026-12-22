import { projectsData } from "../data/projects.js";

const orbit = document.querySelector(".phase-choices");
const modal = document.querySelector("#project-modal");
const content = document.querySelector("#project-content");
const details = modal.querySelector(".project-details");
const result = modal.querySelector(".project-result");
const panelMoon = modal.querySelector(".phase-moon");

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

for (const project of projectsData) {
  const button = element("button", "");
  button.type = "button";
  button.dataset.projectId = project.id;
  button.setAttribute("aria-haspopup", "dialog");
  button.classList.toggle("is-selected", project.id === "satquery-ai");
  const moon = element("span", "", "phase-moon");
  moon.dataset.phase = project.phaseOrder;
  moon.setAttribute("aria-hidden", "true");
  const name = element("span", project.title.split(" (")[0], "phase-name");
  const description = element("span", project.preview, "phase-description");
  description.id = project.id + "-description";
  button.setAttribute("aria-label", project.title);
  button.setAttribute("aria-describedby", description.id);
  button.append(moon, name, description);
  const outcome = project.achievement || project.status;
  if (outcome) {
    const caption = element("span", outcome, "phase-result");
    caption.id = project.id + "-result";
    button.append(caption);
    button.setAttribute("aria-describedby", description.id + " " + caption.id);
  }

  button.addEventListener("click", () => {
    orbit.querySelector(".is-selected")?.classList.remove("is-selected");
    button.classList.add("is-selected");
    showDetails(project);
    modal.showModal();
    content.scrollTop = 0;
  });
  orbit.append(button);
}

// Follow the actual row heights as captions wrap and descriptions appear.
const buttons = [...orbit.querySelectorAll("button")];
function drawOrbit() {
  const columns = Number(getComputedStyle(orbit).getPropertyValue("--columns"));
  const width = orbit.clientWidth;
  const x = width / (2 * columns);
  const radius = buttons[0].firstElementChild.offsetWidth / 2;
  let path = "";
  for (let i = 0; i < buttons.length; i += columns) {
    const y = buttons[i].offsetTop + radius;
    const bend = columns === 6 ? (y - buttons[2].offsetTop - radius) * 25 / 12 : 26;
    if (i === 0) path = `M${x} ${y}`;
    else {
      const gap = buttons[i].offsetTop - parseFloat(getComputedStyle(orbit).rowGap) / 2;
      const previousY = buttons[i - columns].offsetTop + radius;
      const edge = width + 6;
      path += ` Q${edge} ${previousY} ${edge} ${previousY + radius}
        V${gap - 45} Q${edge} ${gap} ${width - x} ${gap}
        C${-x * .25} ${gap} ${-x * .25} ${y} ${x} ${y}`;
    }
    path += ` Q${width / 2} ${y - bend} ${width - x} ${y}`;
  }
  orbit.querySelector("path").setAttribute("d", path);
}
const orbitObserver = new ResizeObserver(drawOrbit);
orbitObserver.observe(orbit);
buttons.forEach(button => orbitObserver.observe(button));

function projectLink(link) {
  const anchor = element("a", link.label + " ↗");
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  return anchor;
}

function showDetails(project) {
  panelMoon.dataset.phase = project.phaseOrder;
  details.replaceChildren();
  if (project.screenshot) {
    const image = document.createElement("img");
    image.alt = project.screenshotAlt || project.title;
    image.onerror = () => image.remove();
    image.src = project.screenshot;
    details.append(image);
  }

  if (project.category) details.append(element("p", project.category, "project-category"));
  const heading = element("h3", project.title);
  heading.id = "project-title";
  details.append(heading);
  if (project.preview) details.append(element("p", project.preview));

  function addSection(title, ...items) {
    const nodes = items.filter(Boolean);
    if (!nodes.length) return;
    const section = document.createElement("section");
    section.append(element("h4", title), ...nodes);
    details.append(section);
  }

  const paragraph = text => text && element("p", text);
  result.replaceChildren();
  const outcome = project.achievement || project.status;
  if (outcome) result.append(element("p", outcome));
  if (project.achievement && project.status) result.append(element("small", project.status));

  const highlights = element("ul", "", "role-orbit");
  for (const item of project.highlights.filter(Boolean)) highlights.append(element("li", item));
  addSection("My role", paragraph(project.roles.join(" · ")), paragraph(project.team),
    highlights.childElementCount && highlights);

  const stack = element("ul", "", "project-stack");
  for (const tech of project.stack.filter(Boolean)) stack.append(element("li", tech));
  addSection("How it was built", paragraph(project.summary), stack.childElementCount && stack,
    project.datasets && paragraph("Data sources: " + project.datasets));

  const links = project.links.filter(link => link.url && link.label);
  if (links.length) {
    const group = document.createElement("div");
    group.className = "project-links";
    group.append(...links.map(projectLink));
    addSection("Links", group);
  }
}

modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
