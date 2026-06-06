
function addProject(projects, proj) {
    const index= projects.findIndex(project=>project.title===proj.title);
    if(index===-1){
      projects.push(proj);
      return true;
    }
      return false;

}

function deleteProject(projects, projectName) {
    const index = projects.findIndex(project=>project.title===projectName);

    if (index !== -1) {
        projects.splice(index, 1);
    }
}

function findProject(projects, projectName) {
    return projects.find(project=>project.title===projectName);
}

export { addProject, deleteProject, findProject };
