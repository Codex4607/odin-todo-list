import { saveProjects } from "./storage.js";
import { toggleComplete } from "./todo.js";
import { deleteTask } from "./project.js";
import { deleteProject } from "./projectManager.js";

const trashSVG=`<svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 128 128"
style="fill:#FA5252;">
<path d="M 49 1 C 47.34 1 46 2.34 46 4 C 46 5.66 47.34 7 49 7 L 79 7 C 80.66 7 82 5.66 82 4 C 82 2.34 80.66 1 79 1 L 49 1 z M 24 15 C 16.83 15 11 20.83 11 28 C 11 35.17 16.83 41 24 41 L 101 41 L 101 104 C 101 113.37 93.37 121 84 121 L 44 121 C 34.63 121 27 113.37 27 104 L 27 52 C 27 50.34 25.66 49 24 49 C 22.34 49 21 50.34 21 52 L 21 104 C 21 116.68 31.32 127 44 127 L 84 127 C 96.68 127 107 116.68 107 104 L 107 40.640625 C 112.72 39.280625 117 34.14 117 28 C 117 20.83 111.17 15 104 15 L 24 15 z M 24 21 L 104 21 C 107.86 21 111 24.14 111 28 C 111 31.86 107.86 35 104 35 L 24 35 C 20.14 35 17 31.86 17 28 C 17 24.14 20.14 21 24 21 z M 50 55 C 48.34 55 47 56.34 47 58 L 47 104 C 47 105.66 48.34 107 50 107 C 51.66 107 53 105.66 53 104 L 53 58 C 53 56.34 51.66 55 50 55 z M 78 55 C 76.34 55 75 56.34 75 58 L 75 104 C 75 105.66 76.34 107 78 107 C 79.66 107 81 105.66 81 104 L 81 58 C 81 56.34 79.66 55 78 55 z"></path>
</svg>`
function renderProjects(projects, onProjectClick,currentProject){
  const projectList=document.querySelector("#projects-list");
  projectList.innerHTML = "";
  if(projects.length===0){
    projectList.innerHTML=`<div class="empty-projects">
  <p>No projects yet</p>
</div>`;
  }
    for(const project of projects){
    const projectCard=document.createElement("div");
    const projectTitle=document.createElement("h3");
    const projectDeleteBtn=document.createElement("button");
    const projectHeader=document.createElement("div");
    
    if (currentProject &&

  currentProject.title === project.title) {
  projectCard.classList.add("active");
}
    projectHeader.classList.add("project-header");
    projectDeleteBtn.classList.add("delete-btn");
    projectDeleteBtn.innerHTML=trashSVG;
    projectCard.classList.add("project-card");

    projectTitle.innerText=project.title;
  
    projectHeader.appendChild(projectTitle);
    projectHeader.appendChild(projectDeleteBtn);
    projectCard.appendChild(projectHeader);
    projectList.appendChild(projectCard);

    projectCard.addEventListener("click",()=>{ 
      onProjectClick(project);
    })
    const tasksContainer=document.querySelector("#tasks-container");
    projectDeleteBtn.addEventListener("click",(event)=>{
      if (!confirm(`Delete ${project.title}?`)) return;
      event.stopPropagation();
      deleteProject(projects, project.title);
      saveProjects(projects);
      if (
        currentProject &&
        currentProject.title === project.title
      ) {
        document.querySelector("#project-title")
          .textContent = "Select a Project";

        document.querySelector("#tasks-container")
          .innerHTML = "";
      }
      renderProjects(projects,onProjectClick,currentProject);
    })
  }
}

function renderTasks(projects, project){
  
  const tasksContainer=document.querySelector("#tasks-container");
  const projectName=document.querySelector("#project-title");
  projectName.textContent=project.title;
  tasksContainer.innerHTML='';
  if (project.tasks.length === 0) {
  tasksContainer.innerHTML =
    `<div class="empty-tasks">

  <p>No tasks yet</p>
  <p>Click + Task to add one</p>
</div>`;
  return;
}
      for(const task of project.tasks){
        
        const taskCard=document.createElement("div");
        const taskTitle=document.createElement("h3");
        const taskDesc=document.createElement("p");
        const taskMeta=document.createElement("div");
        const taskPriority = document.createElement("span");
        const taskDueDate = document.createElement("span");
        const taskCheckbox = document.createElement("input");
        const topRow = document.createElement("div");
        const deleteBtn = document.createElement("button");
        const topright=document.createElement("div");
        taskCheckbox.type = "checkbox";
        taskCheckbox.checked = task.completed;
        taskCheckbox.classList.add("task-checkbox");
        taskCheckbox.addEventListener("change", () => {
          toggleComplete(task);
          saveProjects(projects);
          renderTasks(projects, project);
});
        if (task.completed) {
  taskTitle.classList.add("completed-task");
}
        taskCard.classList.add("task-card");
        taskTitle.classList.add("task-title");
        taskDesc.classList.add("task-description");
        taskMeta.classList.add("task-meta");
        topRow.classList.add("task-header");
        topright.classList.add("top-right");
        deleteBtn.classList.add("delete-btn")


        taskTitle.textContent=task.title;
        taskDesc.textContent=task.description;
        taskPriority.textContent="Priority : "+task.priority;
        taskPriority.classList.add(
  `priority-${task.priority.toLowerCase()}`
);
        taskDueDate.textContent =`Due: `+
          new Date(task.dueDate).toLocaleDateString(
            "en-GB",
            {
              day: "numeric",
              month: "short",
              year: "numeric",
            }
          );
        deleteBtn.innerHTML=trashSVG;
        deleteBtn.addEventListener("click", () => {
          if (!confirm(`Delete ${task.title}?`)) return;
            deleteTask(project, task.title);

            saveProjects(projects);

            renderTasks(projects, project);
});
        
        topright.appendChild(taskCheckbox);
        topright.appendChild(deleteBtn);
        topRow.appendChild(taskTitle);
        topRow.appendChild(topright);
        taskMeta.appendChild(taskPriority);
        taskMeta.appendChild(taskDueDate);
        taskCard.appendChild(topRow);
        if (task.description) {
            taskDesc.textContent = task.description;
            taskCard.appendChild(taskDesc);
          }
        taskCard.appendChild(taskMeta);
        

        tasksContainer.appendChild(taskCard);
      }
}
export {renderProjects, renderTasks}