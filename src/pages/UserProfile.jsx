import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserProfile = () => {
  const { id } = useParams(); // get user id from URL
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <p className="text-center">Loading user details...</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded">
      <h2 className="text-2xl font-bold mb-4">{user.name}</h2>
      <p><span className="font-semibold">Username:</span> {user.username}</p>
      <p><span className="font-semibold">Email:</span> {user.email}</p>
      <p><span className="font-semibold">Phone:</span> {user.phone}</p>
      <p><span className="font-semibold">Website:</span> {user.website}</p>
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Address</h3>
        <p>{user.address.street}, {user.address.city}</p>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold">Company</h3>
        <p>{user.company.name}</p>
      </div>
    </div>
  );
};

export default UserProfile;
