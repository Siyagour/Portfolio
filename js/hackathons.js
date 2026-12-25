import { missionLogsData } from "../data/mission-logs.js";

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function missionCard(item) {
  const card = element("article", "mission-card");
  card.id = item.id.toLowerCase();
  const result = element("div", "mission-result");
  result.append(
    element("p", "mission-rank", item.rank),
    element("p", "mission-context", item.rankContext)
  );

  const info = element("div", "mission-info");
  info.append(
    element("p", "mission-number", "Mission log " + item.entryNumber),
    element("h3", "mission-event-title", item.eventName),
    element("p", "mission-project-meta", `${item.project} · ${item.team} (${item.teamSize} members)`),
    element("p", "mission-reflection", item.reflection)
  );

  const actions = element("div", "mission-actions");
  const project = element("button", "mission-project", "View project ↗");
  project.type = "button";
  project.setAttribute("aria-label", "View project: " + item.project);
  project.setAttribute("aria-haspopup", "dialog");
  project.setAttribute("aria-controls", "project-modal");
  project.addEventListener("click", () => {
    document.querySelector(`#projects button[data-project-id="${item.projectId}"]`).click();
  });
  actions.append(project);

  if (item.demoUrl) {
    const demo = element("a", "mission-demo-link", item.demoLabel + " ↗");
    demo.href = item.demoUrl;
    demo.target = "_blank";
    demo.rel = "noopener noreferrer";
    actions.append(demo);
  }

  info.append(actions);
  card.append(result, info);
  if (item.photo) {
    const photo = item.photo;
    const figure = element("figure", "mission-photo");
    const picture = document.createElement("picture");
    const source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = photo.webp;
    const image = document.createElement("img");
    image.alt = photo.alt;
    image.width = photo.width;
    image.height = photo.height;
    image.loading = "lazy";
    image.decoding = "async";
    picture.append(source, image);
    image.src = photo.src;
    const thumbnail = element("button", "mission-thumbnail");
    thumbnail.type = "button";
    thumbnail.setAttribute("aria-haspopup", "dialog");
    thumbnail.setAttribute("aria-label", "Enlarge photo: " + photo.caption);
    thumbnail.append(picture);
    figure.append(thumbnail, element("figcaption", "mission-photo-caption", photo.caption));

    const viewer = element("dialog", "mission-photo-viewer");
    viewer.setAttribute("aria-label", photo.caption);
    const close = element("button", "mission-photo-close", "Close ×");
    close.type = "button";
    close.autofocus = true;
    close.addEventListener("click", () => viewer.close());
    viewer.append(close, picture.cloneNode(true));
    thumbnail.addEventListener("click", () => viewer.showModal());

    const text = document.createElement("div");
    text.append(...info.children);
    info.classList.add("mission-with-photo");
    info.append(text, figure, viewer);
  }
  return card;
}

export function initMissionLogs() {
  document.getElementById("missions-mount").replaceChildren(...missionLogsData.map(missionCard));
}

initMissionLogs();
