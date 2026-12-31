import findUtilities from "./js/find";
import "./css/style.css";
import "./scss/style.scss";
var find = findUtilities.find;

var url = 'https://reqres.in/api/mytodos';
var id = 0;

function onSave(e) {
    var todoRow = e.target.parentElement.parentElement
    var id = todoRow.getAttribute('id')
    var updatedTodo = todoRow.firstChild.firstChild.value
    var data = {id: id,  todo: updatedTodo}
    fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body : JSON.stringify(data)
    })
    .then(function (res) {
        return res.json()
    })
    .then(function (resData) {
        console.log(resData)
        todoRow.firstChild.innerHTML = resData.todo
        e.target.textContent = 'Edit'
        e.target.removeEventListener('click', onSave)
        e.target.addEventListener('click', onEdit)
    })
}

function onEdit(e) {
    e.target.textContent = 'Save'
    var todoRow = e.target.parentElement.parentElement
    var todoTd = todoRow.firstChild
    var todo = todoTd.textContent
    todoTd.innerHTML = '<input type="text" class="form-control" value='+todo+'>'
    e.target.removeEventListener('click', onEdit)
    e.target.addEventListener('click', onSave)
}

function onDelete(e) {
    var todoRow = e.target.parentElement.parentElement
    var id = todoRow.getAttribute('id')
    fetch(url, {
        method: 'DELETE',  
    })
    .then(function (res) {
        console.log(res.status)
        find('.table').style.display = 'none'
        find('#alert').textContent = 'Deleting'
        find('tbody').removeChild(todoRow)
        find('#alert').textContent = ''
        find('.table').style.display = 'block'
    })
}

document.querySelector('button').addEventListener('click', function (e) {
    var value = e.target.previousElementSibling.value;
    if (value.length) {
        var data = { id: ++id, todo: value }
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(function (res) {
                return res.json()
            })
            .then(function (resData) {
                var tr = document.createElement('tr');
                tr.setAttribute('id', resData.id)
                var td1 = document.createElement('td');
                td1.textContent = resData.todo
                td1.classList.add('w-75')
                var edit = document.createElement('button')
                edit.type = 'button'
                edit.classList.add('btn')
                edit.classList.add('btn-dark')
                edit.textContent = 'Edit'
                edit.addEventListener('click', onEdit)
                var td2 = document.createElement('td');
                td2.append(edit)
                var del = document.createElement('button')
                del.type = 'button'
                del.classList.add('btn','btn-dark')
                del.textContent = 'Delete'
                del.addEventListener('click', onDelete)
                var td3 = document.createElement('td');
                td3.append(del)
                tr.append(td1,td2,td3)
                document.querySelector('#todos tbody').append(tr)
            })
    }
})