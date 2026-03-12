import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export const Navbar = () => {
  const { role, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/login">Login</Link>

      {isAuthenticated && role === "admin" && (
        <>
          {" | "}
          <Link to="/admin">Admin Dashboard</Link>
        </>
      )}

      {isAuthenticated && role === "user" && (
        <>
          {" | "}
          <Link to="/user">User Dashboard</Link>
          {" | "}
          <Link to="/cart">Cart</Link>
        </>
      )}

      {isAuthenticated && (
        <>
          {" | "}
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
};

export default Navbar;