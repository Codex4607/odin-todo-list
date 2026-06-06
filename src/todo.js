function createTodo(title,description,dueDate,priority){
  return{
    title,description,dueDate,priority,completed:false
}
}
function editTodo(task,title,description,dueDate,priority){
  task.title=title;
  task.description=description;
  task.dueDate=dueDate;
  task.priority=priority;

}
function toggleComplete(task){
  task.completed=!task.completed;
}


export {createTodo, toggleComplete,editTodo};