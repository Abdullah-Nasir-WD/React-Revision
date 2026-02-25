import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 bg-gray-800 text-white p-5">
      <h2 className="text-lg font-bold mb-6">Dashboard</h2>

      <ul className="space-y-3">
        <li><Link to="/dashboard">Home</Link></li>
        <li><Link to="/dashboard/users">Users</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;