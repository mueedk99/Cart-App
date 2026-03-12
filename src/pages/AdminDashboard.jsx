import { useSelector,useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";
import { logout } from "../features/auth/authSlice";
import { useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {

  const products = useSelector((state)=>state.products.list)

  const dispatch = useDispatch()

  const [name,setName] = useState("")
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")

  const handleAdd = ()=>{
    dispatch(addProduct(name))
    setName("")
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  const handleChangePassword = () => {
    if (email && newPassword) {
      // Simulate sending reset link
      alert(`Password reset link sent to ${email}. In a real app, this would update your password.`)
      setShowChangePassword(false)
      setEmail("")
      setNewPassword("")
    } else {
      alert("Please fill in all fields")
    }
  }

  return(
    <div className="admin-dashboard">

      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div className="header-actions">
          <button className="change-password-btn" onClick={() => setShowChangePassword(!showChangePassword)}>
            Change Password
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {showChangePassword && (
        <div className="change-password-section">
          <h3>Change Password</h3>
          <div className="password-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button onClick={handleChangePassword}>Send Reset Link</button>
            <button onClick={() => setShowChangePassword(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="product-input">
        <input
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Product Name"
        />
        <button onClick={handleAdd}>
          Add Product
        </button>
      </div>

      <h3>Products</h3>

      <ul className="products-list">
        {products.map((p)=>(
          <li key={p.id}>
            {p.name}
          </li>
        ))}
      </ul>

    </div>
  )
}

export default AdminDashboard