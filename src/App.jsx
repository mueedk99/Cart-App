import { BrowserRouter,Routes,Route } from "react-router-dom"

import Login from "./pages/Login"
import AdminDashboard from "./pages/AdminDashboard"
import UserDashboard from "./pages/UserDashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import "./App.css"

function App(){

  return(

    <div className="app">
      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Login />} />

          <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard/>
            </ProtectedRoute>
          }
          />

          <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <UserDashboard/>
            </ProtectedRoute>
          }
          />

        </Routes>

      </BrowserRouter>
    </div>

  )
}

export default App