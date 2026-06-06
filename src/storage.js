function saveProjects(projects){
  localStorage.setItem("projects",JSON.stringify(projects));
}
function loadProjects(){
  if(localStorage.getItem("projects")!=null){
    return JSON.parse(localStorage.getItem("projects"));
  }
    return [];
}

export {saveProjects, loadProjects}