import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        Users List
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {users.map(user => (
          <div
            key={user.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3 className="font-bold">{user.name}</h3>
            <p className="text-sm text-gray-600">
              {user.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;