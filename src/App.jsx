import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserProfile from "./pages/UserProfile";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">User Profile App</h1>
        <Link to="/" className="hover:text-blue-500">Home</Link>
      </nav>

      {/* Page Content */}
      <main className="flex-grow p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/:id" element={<UserProfile />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 text-center p-4">
        <p>© 2025 User Profile App</p>
      </footer>
    </div>
  );
};

export default App;
