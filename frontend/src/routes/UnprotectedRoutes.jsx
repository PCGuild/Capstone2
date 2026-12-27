import AuthContext from "../context/authContext"
import { useContext } from "react"
import { Navigate, Outlet } from "react-router-dom";
import SessionLoading from "./SessionLoading";

function UnprotectedRoutes() {
  const { isLoading, isAuthenticated, user } = useContext(AuthContext);

  if (isLoading) {
    return <SessionLoading />;
  }

  if (isAuthenticated || user) {
    return <Navigate to="/" replace />;
  } 

  return <Outlet />
}

export default UnprotectedRoutes
