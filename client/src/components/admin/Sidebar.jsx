import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "220px", background: "#1976d2", color: "white", minHeight: "100vh", padding: "20px" }}>
      <h2>Admin Panel</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/admin/dashboard" style={{ color: "white" }}>Dashboard</Link></li>
        <li><Link to="/admin/users" style={{ color: "white" }}>Users</Link></li>
        <li><Link to="/admin/eco-tips" style={{ color: "white" }}>EcoTips</Link></li>
        <li><Link to="/admin/who-standards" style={{ color: "white" }}>WHO Standards</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
