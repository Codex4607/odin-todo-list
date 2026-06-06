function renderProjects(projects){
  const projectList=document.querySelector("#projects-list");
  projectList.innerHTML = "";
  for(const project of projects){
    const projectCard=document.createElement("div");
    const projectTitle=document.createElement("h3");
    projectCard.classList.add("project-card");

    projectTitle.innerText=project.title;
  
    projectCard.appendChild(projectTitle);
    projectList.appendChild(projectCard);

    projectCard.addEventListener("click",()=>{ 
      renderTasks(project);
    })
  }
}

function renderTasks(project){
  const tasksContainer=document.querySelector("#tasks-container");
  const projectName=document.querySelector("#project-title");
  projectName.textContent=project.title;
  tasksContainer.innerHTML="";
      for(const task of project.tasks){
        const taskCard=document.createElement("div");
        const taskTitle=document.createElement("h3");
        const taskDesc=document.createElement("p");
        const taskMeta=document.createElement("div");
        const taskPriority = document.createElement("span");
        const taskDueDate = document.createElement("span");
        const taskCheckbox = document.createElement("input");
        const topRow = document.createElement("div");
        taskCheckbox.type = "checkbox";
        taskCheckbox.checked = task.completed;
        
        taskCard.classList.add("task-card");
        taskTitle.classList.add("task-title");
        taskDesc.classList.add("task-description");
        taskMeta.classList.add("task-meta");
        topRow.classList.add("task-header");


        taskTitle.textContent=task.title;
        taskDesc.textContent=task.description;
        taskPriority.textContent="Priority: "+task.priority;
        taskDueDate.textContent=task.dueDate;
        
        topRow.appendChild(taskCheckbox);
        topRow.appendChild(taskTitle);
        taskMeta.appendChild(taskPriority);
        taskMeta.appendChild(taskDueDate);
        taskCard.appendChild(topRow);
        taskCard.appendChild(taskDesc);
        taskCard.appendChild(taskMeta);
        

        tasksContainer.appendChild(taskCard);
      }
}
export {renderProjects, renderTasks}