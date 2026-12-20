import { Outlet, Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/authContext";
import NavBar from "../components/layout/NavBar";

function BuyerRoutes() {
  const { isLoading, isAuthenticated, user } = useContext(AuthContext);

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center" role="status">
        Checking your session...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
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
