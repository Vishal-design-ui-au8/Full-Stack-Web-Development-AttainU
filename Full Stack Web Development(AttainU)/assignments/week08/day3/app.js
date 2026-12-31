class Actions {
    url = 'https://reqres.in/api/mytodos';
    id = 0;
    add(e) {
        var value = e.target.previousElementSibling.value;
        if (value.length) {
            var data = { id: ++this.id, todo: value }
            return fetch(this.url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
                .then(function (res) {
                    return res.json()
                })
        }
    }

    save(e) {
        var todoRow = e.target.parentElement.parentElement
        var id = todoRow.getAttribute('id')
        var updatedTodo = todoRow.firstChild.firstChild.value
        var data = { id: id, todo: updatedTodo }
        return fetch(this.url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(function (res) {
                return res.json()
            })
    }

    delete(e) {
        var todoRow = e.target.parentElement.parentElement
        var id = todoRow.getAttribute('id')
        return fetch(this.url, {
            method: 'DELETE',
        })
    }
}

class DOMManipulations extends Actions{
    editBtn = (e) => this.editDOM(e)
    saveBtn = (e)=> this.save(e).then((resData)=> this.saveDOM(e, resData))
    addDOM(resData) {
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
        edit.addEventListener('click', this.editBtn)
        var td2 = document.createElement('td');
        td2.append(edit)
        var del = document.createElement('button')
        del.type = 'button'
        del.classList.add('btn', 'btn-dark')
        del.textContent = 'Delete'
        del.addEventListener('click', (e) => this.deleteDOM(e))
        var td3 = document.createElement('td');
        td3.append(del)
        tr.append(td1, td2, td3)
        document.querySelector('#todos tbody').append(tr)
    }

    editDOM(e) {
        e.target.textContent = 'Save'
        var todoRow = e.target.parentElement.parentElement
        var todoTd = todoRow.firstChild
        var todo = todoTd.textContent
        console.log(todo)
        todoTd.innerHTML = `<input type="text" class="form-control" value='${todo}'/>`
        e.target.removeEventListener('click', this.editBtn)
        e.target.addEventListener('click', this.saveBtn)
    }

    saveDOM(e, resData) {
        var todoRow = e.target.parentElement.parentElement
        todoRow.firstChild.innerHTML = resData.todo
        e.target.textContent = 'Edit'
        e.target.removeEventListener('click', this.saveBtn)
        e.target.addEventListener('click', (e) => this.editDOM(e))
    }

    deleteDOM(e) {
        var todoRow = e.target.parentElement.parentElement
        document.querySelector('tbody').removeChild(todoRow)
    }
}

let action = new Actions()
let DOMManipulator = new DOMManipulations()

document.querySelector('button').addEventListener('click', (e)=> action.add(e).then((resData)=> {
    DOMManipulator.addDOM(resData)
}))