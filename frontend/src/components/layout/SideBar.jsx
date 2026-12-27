import { NavLink, useNavigate } from "react-router-dom";
import {
  ArrowLeftRight,
  BarChart3,
  Box,
  House,
  LogOut,
  MessageSquareText,
  ShoppingCart,
  UsersRound,
} from "lucide-react";
import { useContext } from "react";
import AuthContext from "../../context/authContext";

const links = [
  { label: "Dashboard", to: "/seller", icon: House, end: true },
  { label: "Products", to: "/seller/products", icon: Box },
  { label: "Orders", to: "/seller/orders", icon: ShoppingCart },
  { label: "Messages", to: "/seller/messages", icon: MessageSquareText },
  { label: "Analytics", to: "/seller/analytics", icon: BarChart3 },
  { label: "Customers", to: "/seller/customers", icon: UsersRound },
];

export default function SideBar({ seller }) {
  const { user, logout, setActiveMode } = useContext(AuthContext);
  const navigate = useNavigate();
  const storeName = seller?.store_name?.trim() || "Your Store";
  const userName = user?.name?.trim() || "Seller";
  const initials = userName
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-200 bg-white px-3 py-4 text-slate-700 dark:border-[#303946] dark:bg-[#1C222B] dark:text-[#A1AAB8] lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:px-4">
      <div className="mb-5 flex items-center gap-3 px-1.5">
        <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-300">
          <Box size={19} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-900 dark:text-[#F1F5F9]" title={storeName}>
            {storeName}
          </p>
          <p className="text-xs text-slate-500 dark:text-[#8E99A8]">Seller Console</p>
        </div>
      </div>

      <nav className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1" aria-label="Seller navigation">
        {links.map(({ label, to, icon: Icon, count, end }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-[#A1AAB8] dark:hover:bg-[#273342] dark:hover:text-[#F1F5F9]"
              }`
            }
          >
            <Icon size={16} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{label}</span>
            {count && (
              <span className="ml-auto rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] leading-none text-slate-600 dark:bg-[#303946] dark:text-[#CBD5E1]">
                {count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => {
          setActiveMode("buyer");
          navigate("/");
        }}
        className="mt-3 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:text-[#A1AAB8] dark:hover:bg-[#273342] dark:hover:text-[#F1F5F9] cursor-pointer"
      >
        <ArrowLeftRight size={16} aria-hidden="true" />
        Switch to Buyer
      </button>

      <div className="mt-4 flex items-center gap-2 border-t border-slate-200 px-1.5 pt-3 dark:border-[#303946] lg:mt-auto">
        <div className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700 dark:bg-[#303946] dark:text-[#F1F5F9]" aria-hidden="true">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-slate-900 dark:text-[#F1F5F9]" title={userName}>
            {userName}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-[#8E99A8]">Seller</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="grid size-8 shrink-0 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-[#A1AAB8] dark:hover:bg-[#273342] dark:hover:text-[#F1F5F9] cursor-pointer"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
