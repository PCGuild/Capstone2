import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/authContext";
import NavBar from "../components/layout/NavBar";
import SessionLoading from "./SessionLoading";

function BuyerRoutes() {
  const { isLoading, isAuthenticated, user, activeMode } = useContext(AuthContext);
  const location = useLocation();

  if (isLoading) {
    return <SessionLoading />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (location.pathname === "/" && activeMode === "seller") {
    return <Navigate to="/seller" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="shrink-0">
        <NavBar />
      </div>
      <main className="min-h-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default BuyerRoutes
