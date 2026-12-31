const { constructTodo, constructElement, createTodo } = require("./util");

test("it should create a new todo object", () => {
  const todo = constructTodo("vishal", "sreevaatsav");
  expect(todo).toEqual({ title: "vishal", body: "sreevaatsav" });
});
test("it should create a HTMl element in a string", () => {
  const todoListItem = constructElement({ title: "vishal", body: "sreevaatsav" });
  expect(todoListItem.trim()).toBe(`<li><p>vishal</p><p>sreevaatsav</p></li>`);
});
test("create a todo", () => {
  const todoListItem = createTodo("Todo 1", "Body 1");
  expect(todoListItem).toBe();
});
