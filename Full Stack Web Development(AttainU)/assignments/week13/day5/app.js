const { func } = require("prop-types");

var todoCreateForm = document.querySelector(".todo_form");
var todoEditModal = document.querySelector(".todo_edit");
var todoList = document.querySelector(".todo_list");
var editInput = document.querySelector(".todo_edit .edit-input-todo");
var hiddenInput = document.querySelector(".edit-input-id");
var editConfirmButton = document.querySelector(".edit_buttons .btn-edit");
var cancelButton = document.querySelector(".edit_buttons .btn-delete");

var todos = [];
function generateRandomId() {
    return Date.now().toString();
}
 
function createTodo(event) {
}

todoCreateForm.addEventListener("submit", createTodo);

editCreateForm.addEventListener("click", function (event) {
});

cancelButton.addEventListener("click", function() {
    todoEditModal.getElementsByClassName.display="none";
});

//Serviceworker registration
if (navigator.serviceWorker) {
    navigator.serviceWorker.register("../serviceWorker.js")
}