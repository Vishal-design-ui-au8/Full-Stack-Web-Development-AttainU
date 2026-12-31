function constructTodo(title = "", body = "") {
  return { title, body };
}
function constructElement(todo) {
  return `<li><p>${todo.title}</p><p>${todo.body}</p></li>`;
}

function createTodo(title, body) {
  const todo = constructTodo(title, body);
  console.log(todo);
  const todoListItem = constructElement(todo);
  return todoListItem;
}
module.exports = {
  constructTodo,
  constructElement,
  createTodo,
};
