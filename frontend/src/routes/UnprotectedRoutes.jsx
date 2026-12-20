import AuthContext from "../context/authContext"
import { useContext } from "react"
import { Navigate, Outlet } from "react-router-dom";

function UnprotectedRoutes() {
  const { isAuthenticated, user } = useContext(AuthContext);

  if (isAuthenticated || user) {
    return <Navigate to="/" replace />;
  } 

  return <Outlet />
}

export default UnprotectedRoutes