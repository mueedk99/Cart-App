import { useSelector,useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { logout } from "../features/auth/authSlice";
import "./UserDashboard.css";
import { useState } from "react";

const UserDashboard = ()=>{

  const products = useSelector((state)=>state.products.list)
  const cart = useSelector((state)=>state.cart.items)

  const dispatch = useDispatch()

  const [showChangePassword, setShowChangePassword] = useState(false)
  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")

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

    <div className="user-dashboard">

      <div className="dashboard-header">
        <h2>User Dashboard</h2>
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

      <div className="products-section">
        <h3>Products</h3>

        {products.map((p)=>(
          <div key={p.id} className="product-item">

            <span>{p.name}</span>

            <button
            onClick={()=>dispatch(addToCart(p))}
            >
              Add to Cart
            </button>

          </div>
        ))}
      </div>

      <div className="cart-section">
        <h3>Cart</h3>

        {cart.map((item,i)=>(
          <div key={i} className="cart-item">
            {item.name}
          </div>
        ))}
      </div>

    </div>

  )
}

export default UserDashboard