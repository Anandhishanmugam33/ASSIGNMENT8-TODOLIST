let todos = [];


// Load data from localStorage
window.onload = function () {

    let storedTodos = localStorage.getItem("todos");

    if(storedTodos){

        todos = JSON.parse(storedTodos);

        displayTodos(todos);
    }
};
// Save to localStorage
function saveTodos(){

    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );
}
// Add Todo
function addTodo(){

    let input = document.getElementById("todoInput");
    let task = input.value.trim();
    // Validation
    if(task === ""){
        alert("Please enter a task");
        return;
    }
    let todo = {
        id: Date.now(),
        text: task,
       completed: false
    };
    todos.push(todo);
    saveTodos();
    displayTodos(todos);
    input.value = "";
}
 // Display Todos
function displayTodos(todoArray){
    let todoList = document.getElementById("todoList");
    todoList.innerHTML = "";
    if(todoArray.length === 0){
    todoList.innerHTML = "<h3>No Tasks Found</h3>";
        return;
    }
    todoArray.forEach(function(todo){
        let li = document.createElement("li");
        if(todo.completed){
            li.classList.add("completed");
        }
        li.innerHTML = ` <span>${todo.text}</span>
           <div class="todo-buttons">
                <button onclick="toggleTodo(${todo.id})"> ${todo.completed ? "Pending" : "Complete"}</button>
                <button onclick="editTodo(${todo.id})">Edit  </button>
                <button onclick="deleteTodo(${todo.id})">Delete </button>
                </div>`;
        todoList.appendChild(li);
    });
}
// Delete Todo
function deleteTodo(id){
    todos = todos.filter(function(todo){
        return todo.id !== id;
    });
    saveTodos();
    displayTodos(todos);
}
// Complete / Pending
function toggleTodo(id){
    todos = todos.map(function(todo){
        if(todo.id === id){
            todo.completed = !todo.completed;
        }
        return todo;});
    saveTodos();
    displayTodos(todos);
}

// Edit Todo
function editTodo(id){
    let newTask = prompt("Edit your task");
    if(newTask === null || newTask.trim() === ""){
        alert("Task cannot be empty");
        return;
    }
    todos = todos.map(function(todo){
        if(todo.id === id){
            todo.text = newTask;
        }
        return todo;
    });
    saveTodos();
    displayTodos(todos);
}
// Filter Todos
function filterTodos(type){
    if(type === "all"){
        displayTodos(todos);
    }
    else if(type === "completed"){
        let completedTodos = todos.filter(function(todo){
            return todo.completed;
        });
        displayTodos(completedTodos);
    }
    else if(type === "pending"){
        let pendingTodos = todos.filter(function(todo){
            return !todo.completed;
        });
        displayTodos(pendingTodos);
    }
}

// Search Todo
function searchTodo(){
    let searchText = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let filteredTodos = todos.filter(function(todo){
            return todo.text
            .toLowerCase()
            .includes(searchText);
    });

    displayTodos(filteredTodos);
}