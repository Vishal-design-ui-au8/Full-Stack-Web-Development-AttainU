class Users {
  api() {
    return fetch("https://reqres.in/api/users?page=2").then((response) => {
      return response.json();
    });
  }
}

export default Users;
