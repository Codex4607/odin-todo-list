import "./styles.css";
import { createTodo } from "./todo.js";
import { createProject, addTask } from "./project.js";
import { addProject } from "./projectManager.js";
import { loadProjects, saveProjects } from "./storage.js";
import { renderProjects, renderTasks } from "./dom.js";

let projects = loadProjects();

const p1 = createProject("Academics", "College");
const p2 = createProject("Fitness", "Gym stuff");

addProject(projects,p1);
addProject(projects,p2);

renderProjects(projects);

const addProjectBtn = document.querySelector("#add-project-btn");

const modal= document.querySelector("#project-modal");

const cancelBtn = document.querySelector("#cancel-project-btn");

addProjectBtn.addEventListener("click", () => {
modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

const projectForm = document.querySelector("#project-form");

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const projectNameInput =
    document.querySelector("#project-name");

  const projectDescriptionInput =
    document.querySelector("#project-description");

  const projectName = projectNameInput.value;
  const description = projectDescriptionInput.value;

  const project = createProject(
    projectName,
    description
  );

  if (addProject(projects, project)) {
    console.log("Project Added successfully");

    saveProjects(projects);

    modal.classList.add("hidden");

    projectForm.reset();
  } else {
    alert("Project name cannot be repeated!");

    projectNameInput.value = "";
    projectNameInput.focus();
  }

  renderProjects(projects);
});