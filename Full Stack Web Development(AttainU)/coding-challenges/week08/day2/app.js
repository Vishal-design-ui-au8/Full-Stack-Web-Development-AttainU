const url = 'https://reqres.in/api/mytodos';
let id = 0;

function onSave(e) {
    const todoRow = e.target.parentElement.parentElement;
    const id = todoRow.getAttribute("id");
    const updatedTodo = todoRow.firstChild.firstChild.value;
    const data = {id: id, todo: updatedTodo};
    fetch(url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body : JSON.stringify(data),
    })
    .then((res) => {
        return res.json();
    })
    .then((resData) => {
        console.log(resData);
        todoRow.firstChild.innerHTML = resData.todo;
        e.target.textContent = "Edit";
        e.target.removeEventListener("click", onSave);
        e.target.addEventListener("click", onEdit);
    });
}

function onEdit(e) {
    e.target.textContent = "Save";
    const todoRow = e.target.parentElement.parentElement;
    const todoTd = todoRow.firstChild;
    const todo = todoTd.textContent;
    todoTd.innerHTML = '<input type="text" class="form-control" value=' +todo+ ">";
    e.target.removeEventListener("click", onEdit);
    e.target.addEventListener("click", onSave);
}

function onDelete(e) {
    const todoRow = e.target.parentElement.parentElement;
    const id = todoRow.getAttribute("id");
    fetch(url, {
        method: "DELETE",  
    })
    .then((res) => {
        console.log(res.status);
        document.querySelector(".table").style.display = "none";
        document.querySelector("#alert").textContent = "Deleting";
        document.querySelector("tbody").removeChild(todoRow);
        document.querySelector("#alert").textContent = "";
        document.querySelector(".table").style.display = "block";
    });
}

document.querySelector("button").addEventListener("click", function (e) {
    const value = e.target.previousElementSibling.value;
    if (value.length) {
        let data = { id: ++id, todo: value };
        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })
            .then((res) => {
                return res.json();
            })
            .then((resData) => {
                const tr = document.createElement("tr");
                tr.setAttribute("id", resData.id);
                const td1 = document.createElement("td");
                td1.textContent = resData.todo;
                td1.classList.add("w-75");
                const edit = document.createElement("button");
                edit.type = "button";
                edit.classList.add("btn");
                edit.classList.add("btn-dark");
                edit.textContent = "Edit";
                edit.addEventListener("click", onEdit);
                const td2 = document.createElement("td");
                td2.append(edit);
                const del = document.createElement("button");
                del.type = "button";
                del.classList.add("btn","btn-dark");
                del.textContent = "Delete";
                del.addEventListener("click", onDelete);
                const td3 = document.createElement("td");
                td3.append(del);
                tr.append(td1,td2,td3);
                document.querySelector("#todos tbody").append(tr);
            });
    }
});