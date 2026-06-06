import { saveProjects } from "./storage.js";
function createProject(title, description){
  return{
    title,
    description,
    tasks:[]
  }
}

function addTask(project, task){
  const index= project.tasks.findIndex(currtask=>currtask.title===task.title);
    if(index===-1){
      project.tasks.push(task);
      return true;
    }
      return false;
  
}

function findTask(project, taskName){
  return project.tasks.find(task=>task.title===taskName);
  
}

function deleteTask(project, taskName){
  const index=project.tasks.findIndex(task=>task.title===taskName);
  if(index!==-1){
    project.tasks.splice(index,1);
  }
}
export {createProject, addTask,deleteTask,findTask};