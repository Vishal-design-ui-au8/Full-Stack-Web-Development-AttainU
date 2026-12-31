import React from 'react';
import withSpinner from './withSpinner';

const fetchUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: [ {id: 1, name: "Vishal"}, { id: 2, name: "Dulqur"}, { id: 3, name: "pearson" }, { id: 4, name: "drack" } ]
    });
    }, 1500);
  });
};

const UserList = ({ users }) => {
  
    return ( <ul> {users.map(user => (
     <li key={user.id}>{user.name}</li>
    ))}
    </ul>
    );
};

export default withSpinner(UserList, fetchUsers);