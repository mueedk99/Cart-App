import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {

    if(username === "admin" && password === "admin123"){

      dispatch(login({username:"admin",role:"admin"}))
      navigate("/admin")

    }else if(username === "user" && password === "user123"){

      dispatch(login({username:"user",role:"user"}))
      navigate("/user")

    }else{

      alert("Invalid username or password")

    }
  }

  return(
    <div className="login-container">

      <h2>Login</h2>

      <input
      type="text"
      placeholder="username"
      value={username}
      onChange={(e)=>setUsername(e.target.value)}
      />

      <input
      type="password"
      placeholder="password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

      <div className="login-hint">
        <p>Admin: admin / admin123</p>
        <p>User: user / user123</p>
      </div>

    </div>
  )
}

export default Login