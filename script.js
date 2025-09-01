//Selector
const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const filterOption = document.querySelector(".filter-todo");


//Event Listeners
// document.addEventListener("DOMContentLoaded", getLocalTodos);
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", delectCheck);
filterOption.addEventListener("change", filterTodo);


//Functions
function addTodo(event){
    //prevent form submitting
    event.preventDefault();
    //todo Div
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    //crete li
    const newTodo = document.createElement("li");
    newTodo.innerHTML = todoInput.value;
    newTodo.classList.add("todo-task");
    todoDiv.appendChild(newTodo);
    //complete button
    const completeButton = document.createElement("button");
    completeButton.innerHTML = '<i class="fa-solid fa-check"></i>';
    completeButton.classList.add("completeBtn");
    todoDiv.appendChild(completeButton);
    //delete button
    const deleteButton = document.createElement("button");
    deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    deleteButton.classList.add("deleteBtn");
    todoDiv.appendChild(deleteButton);
    //append to list
    todoList.appendChild(todoDiv);
    //clear input value
    todoInput.value = "";
}

function delectCheck(event) {
    const item = event.target;
    //delete tasks
    if (item.classList[0] === "deleteBtn") {
        const todo = item.parentElement;
        //animation
        todo.classList.add("fall");
        todo.addEventListener("transitionend", function(){
            todo.remove();
        })
        
    }
    //check tasks
    if (item.classList[0] === "completeBtn") {
        const todo = item.parentElement;
        todo.classList.toggle("completed");
    }

}

function filterTodo(e) {
    const todos = todoList.childNodes;
    for(let i = 1; i < todos.length; i++ ) {
        switch (e.target.value) {
            case "all":
                todos[i].style.display = "flex";
                break;
        
            case "complete":
                if (todos[i].classList.contains("completed")) {
                    todos[i].style.display = "flex";
                } else {
                    todos[i].style.display = "none";
                } 
                break;
            
            case "incomplete":
                if (!todos[i].classList.contains("completed")) {
                    todos[i].style.display = "flex";
                } else {
                    todos[i].style.display = "none";
                } 
                break;
                
        }
    }
}


// function saveLocalTodos(todo) {
//     let todos;
//     if(localStorage.getItem("todos") === null) {
//         todos = [];
//     } else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//     }
//     todos.push(todo);
//     localStorage.setItem("todos", JSON.stringify(todos));
// }

// function getLocalTodos() {
//     let todos;
//     if(localStorage.getItem("todos") === null) {
//         todos = [];
//     } else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//     }
//     todos.forEach(function(todo) {
//         const todoDiv = document.createElement("div");
//         todoDiv.classList.add("todo");
//         const newTodo = document.createElement("li");
//         newTodo.innerText = todo;
//         newTodo.classList.add("todo-item");
//         todoDiv.appendChild(newTodo);

//         const completedButton = document.createElement("button");
//         completedButton.innerHTML = '<i class="fas fa-check-circle"></li>';
//         completedButton.classList.add("complete-btn");
//         todoDiv.appendChild(completedButton);

//         const trashButton = document.createElement("button");
//         trashButton.innerHTML = '<i class="fas fa-trash"></li>';
//         trashButton.classList.add("trash-btn");
//         todoDiv.appendChild(trashButton);

//         todoList.appendChild(todoDiv);
//     });
// }

// function removeLocalTodos(todo) {
//     let todos;
//     if(localStorage.getItem("todos") === null) {
//         todos = [];
//     } else {
//         todos = JSON.parse(localStorage.getItem("todos"));
//     }

//     const todoIndex = todo.children[0].innerText;
//     todos.splice(todos.indexOf(todoIndex), 1);
//     localStorage.setItem("todos", JSON.stringify(todos));
// }

 