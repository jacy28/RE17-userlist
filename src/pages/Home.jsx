import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">User List</h2>
      <ul className="space-y-3">
        {users.map((user) => (
          <li key={user.id} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="text-xl font-semibold">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>
            <Link
              to={`/user/${user.id}`}
              className="text-blue-600 hover:underline"
            >
              View Profile →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
