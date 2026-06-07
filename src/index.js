import "./styles.css";
import { addTask, createProject } from "./project.js";
import { addProject } from "./projectManager.js";
import { loadProjects, saveProjects } from "./storage.js";
import { renderProjects, renderTasks } from "./dom.js";
import { createTodo } from "./todo.js";

// ======================
// State
// ======================

let projects = loadProjects();
let currentProject = null;

// ======================
// Temporary Test Data
// ======================

// const p1 = createProject("Academics", "College");
// const p2 = createProject("Fitness", "Gym stuff");

// addProject(projects, p1);
// addProject(projects, p2);

// ======================
// Initial Render
// ======================
function selectProject(project) {
  currentProject = project;

  renderProjects(
    projects,
    selectProject,
    currentProject
  );

  renderTasks(projects, project);
}
renderProjects(projects, selectProject,currentProject);

// ======================
// Project Modal
// ======================

const projectModal = document.querySelector("#project-modal");

const addProjectBtn =
  document.querySelector("#add-project-btn");

const cancelBtn =
  document.querySelector("#cancel-project-btn");

addProjectBtn.addEventListener("click", () => {
 projectModal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
 projectModal.classList.add("hidden");
});

// ======================
// Project Form
// ======================

const projectForm = document.querySelector("#project-form");

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const projectNameInput =
    document.querySelector("#project-name");

  const projectDescriptionInput =
    document.querySelector("#project-description");

  const projectName =
    projectNameInput.value;

  const description =
    projectDescriptionInput.value;

  const project =
    createProject(projectName, description);

  if (addProject(projects, project)) {
    console.log("Project Added Successfully");

    saveProjects(projects);

   projectModal.classList.add("hidden");

    projectForm.reset();
    currentProject = project;
    renderProjects(projects, selectProject, currentProject);
    renderTasks(projects, currentProject);
  } else {
    alert("Project name cannot be repeated!");

    projectNameInput.value = "";
    projectNameInput.focus();
  }
});

// ======================
// Task Modal
// ======================

const addTaskBtn = document.querySelector("#add-task-btn");
const taskModal = document.querySelector("#task-modal");
const taskCancelBtn = document.querySelector("#cancel-task-btn");

addTaskBtn.addEventListener("click",()=>{
  if (currentProject === null) {
    alert("Please select a project first!");
    return;
  }
  taskModal.classList.remove("hidden");
});

taskCancelBtn.addEventListener("click",()=>{
  taskModal.classList.add("hidden");
});



// ======================
// Task Form
// ======================
const taskForm = document.querySelector("#task-form");

taskForm.addEventListener("submit",(event)=>{
  event.preventDefault();
  const taskNameInput=document.querySelector("#task-name");

  const taskDescriptionInput=document.querySelector("#task-description");

  const taskDueDateInput=document.querySelector("#due-date");

  const taskPriorityInput=document.querySelector("#task-priority");

  const taskName=taskNameInput.value;

  const taskDescription=taskDescriptionInput.value;

  const taskDueDate=taskDueDateInput.value;

  const taskPriority=taskPriorityInput.value;

  const task=createTodo(taskName,taskDescription,taskDueDate,taskPriority);

  if(addTask(currentProject,task)){
    console.log("Task Added Successfully");
    
    saveProjects(projects);
    taskModal.classList.add("hidden");

    taskForm.reset();

    renderTasks(projects,currentProject);
  }
  else{
    alert("Task name cannot be repeated!");
    taskNameInput.value="";
    taskNameInput.focus();
  }
});
