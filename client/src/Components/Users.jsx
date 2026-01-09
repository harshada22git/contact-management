import React from 'react';

const Users = ({ users, onDelete, onEdit }) => {
  if (users.length === 0) return <p>No users yet</p>;

  return (
    <div>
      <h3>Users List</h3>
      {users.map((user, index) => (
        <div key={index} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Mobile:</b> {user.mobile}</p>
          <p><b>Message:</b> {user.message}</p>

          <button onClick={() => onEdit(index)}>Edit</button>
          <button onClick={() => onDelete(index)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Users;
