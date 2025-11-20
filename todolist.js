const toDoList = [];
renderTodoList();

function renderTodoList(){
  let todoListHtml = '';
  for (let i = 0; i < toDoList.length; i++) {
    const task = toDoList[i].name;
    const datevalue = toDoList[i].date;

    todoListHtml += `
  <div class="todo-item">
    <span class="task">${task}</span>
    <span class="date">${datevalue}</span>
    <button class="delete-btn" onclick="deleteTask(${i})">Delete</button>
  </div>
`;
  }

  document.querySelector('.js-result').innerHTML = todoListHtml;
}

function addToDo() {
  const inputElement = document.querySelector('.js-todo-name');
  const inputDate = document.querySelector('.js-todo-date');

  const task = inputElement.value.trim();
  const datevalue = inputDate.value;

  // if (!isNaN(task)){
  //   alert(`Task cannot be number only. Please enter a meaningful task.`);
  //   inputElement.value="";
  //   return;
  // }
   if (task === "") {
    alert("Task cannot be empty!");
    return;
  };
   if (datevalue === "") {
    alert("Please select a date.");
    return;
  };
  if(!/^[A-Za-z]/.test(task)){
    alert(`Task must start with a letter (A–Z).`);
    return;
  };



 

  toDoList.push({ name: task, date: datevalue });

  inputElement.value = '';
  inputDate.value = '';

  renderTodoList();   // 
}

function deleteTask(index) {
  toDoList.splice(index, 1);
  renderTodoList();   
}
