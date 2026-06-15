import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="user-list-container">
      <h2 className="user-list-title">Users Directory</h2>
      <div className="user-grid">
        {listOfUsers.map((user) => (
          <div className="user-card" key={user.id}>
            <div className="user-avatar">{user.name.charAt(0)}</div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-username">@{user.username}</p>
              <p className="user-detail">📧 {user.email}</p>
              <p className="user-detail">📞 {user.phone}</p>
              <p className="user-detail">
                🏙️ {user.address.city}, {user.address.zipcode}
              </p>
              <p className="user-detail">🌐 {user.website}</p>
              <p className="user-company">🏢 {user.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
