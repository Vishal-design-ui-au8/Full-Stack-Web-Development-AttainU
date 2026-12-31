import React from "react";
import "./styles.css";
import AdderComponent from './AdderComponent';
import UserList from './UserList';
export default function App() {
  return (
    <div className="App">
      <AdderComponent a={3} b={5} />
      <UserList />
    </div>
  );
}
