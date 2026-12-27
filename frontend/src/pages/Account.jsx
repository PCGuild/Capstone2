import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  UserRound,
  Clock3,
  Truck,
  CreditCard,
  Headphones,
} from "lucide-react";
import AuthContext from "../context/authContext";

const navigation = [
  { label: "Overview", icon: UserRound },
  { label: "My orders", icon: Package, count: 3 },
  { label: "Saved items", icon: Heart, count: 5 },
  { label: "Addresses", icon: MapPin },
  { label: "Settings", icon: Settings },
];

const orders = [
  {
    id: "#TH-2026-00128",
    name: "Performance CPU + 1TB NVMe SSD",
    date: "December 14, 2026",
    price: "₱11,498",
    status: "Delivered",
    icon: Package,
  },
  {
    id: "#TH-2026-00112",
    name: "Mechanical Keyboard",
    date: "December 09, 2026",
    price: "₱2,450",
    status: "On the way",
    icon: Truck,
  },
  {
    id: "#TH-2026-00098",
    name: "Wireless Gaming Mouse",
    date: "December 02, 2026",
    price: "₱1,299",
    status: "Processing",
    icon: Clock3,
  },
];

const stats = [
  {
    label: "Orders placed",
    value: "12",
  },
  {
    label: "Saved items",
    value: "05",
  },
  {
    label: "Cart items",
    value: "02",
  },
];

export default function Account() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  const { user, logout, setActiveMode } = useContext(AuthContext);
  const initials = user.name.split(" ")
    .map((n) => n[0]).join("").toUpperCase() || null;

  const getStatusStyle = (status) => {
    if (status === "Delivered")
      return "text-green-700";

    if (status === "On the way")
      return "text-blue-700";

    return "text-orange-700";
  };

  return (
    <div className="min-h-screen bg-[#F9FBFC] text-[#111827]">
      <div className="mx-auto max-w-360 px-5 pb-8 sm:px-8 lg:px-12">

        {/* Header */}
        <header className="flex flex-col justify-between gap-5 border-b border-[#D9DEE5] pb-7 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              My Account
            </h1>

            <p className="mt-2 text-sm text-[#6B7280]">
              Manage your profile, orders, saved items, and account settings.
            </p>
          </div>

          <button className="flex w-fit items-center gap-3 rounded-lg bg-[#159BD5] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#1188BF] cursor-pointer"
            onClick={() => {
              setActiveMode("seller");
              navigate("/seller");
            }}
          >
            Become a Seller
            <ChevronRight size={15} />
          </button>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* Sidebar */}
          <aside className="flex flex-col rounded-2xl border border-[#D9DEE5] bg-white p-5">

            {/* Profile */}
            <div className="border-b border-[#E5E7EB] pb-7">
              <div className="flex flex-col items-center text-center">
                <div className="flex size-20 items-center justify-center rounded-full border border-[#D9E4F5] bg-[#EEF6FF] text-[#2563EB]">
                  {initials && <span className="font-medium text-xl">{initials}</span>}
                  {!initials && <UserRound size={54} strokeWidth={1.3} />}
                </div>

                <h2 className="mt-4 text-sm font-bold">
                  {user.name}
                </h2>

                <p className="mt-1 text-xs text-[#6B7280]">
                  {user.email}
                </p>
              </div>

              <button
                onClick={() => setActiveTab("Settings")}
                className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-[#2563EB] hover:text-blue-800 cursor-pointer"
              >
                Edit profile
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="space-y-1 py-6">
              <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9CA3AF]">
                Account menu
              </p>

              {navigation.map((item) => {
                const Icon = item.icon;
                const selected = activeTab === item.label;

                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveTab(item.label)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition cursor-pointer ${
                      selected
                        ? "bg-[#EEF6FF] font-semibold text-[#2563EB]"
                        : "text-[#4B5563] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} strokeWidth={1.7} />
                      {item.label}
                    </span>

                    <span className="flex items-center gap-2">
                      {item.count && (
                        <span className="text-xs text-[#9CA3AF]">
                          {item.count}
                        </span>
                      )}

                      {selected && (
                        <ChevronRight size={15} />
                      )}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Logout */}
            <div className="border-t border-[#E5E7EB] pt-5">
              <button 
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-500 transition hover:text-red-700 cursor-pointer"
                onClick={logout}  
              >
                <LogOut size={17} />
                Log out
              </button>
            </div>

            {/* Support */}
            <div className="mt-7 hidden rounded-xl border border-[#D9DEE5] bg-[#F9FBFC] p-4 lg:block">
              <Headphones size={20} className="text-[#2563EB]" />

              <p className="mt-3 text-sm font-semibold">
                Need some help?
              </p>

              <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                Our support team is here if you need assistance with an order.
              </p>

              <button className="mt-4 text-xs font-semibold text-[#2563EB] hover:underline">
                Contact support →
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="min-w-0">

            {activeTab === "Overview" ? (
              <div className="space-y-8">

                {/* Statistics */}
                <section>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold">
                      Your activity
                    </h3>

                    <span className="text-[10px] font-medium uppercase tracking-wider text-[#9CA3AF]">
                      Account summary
                    </span>
                  </div>

                  <div className="grid grid-cols-3">
                    {stats.map((stat, index) => {
                      const labels = ["ORDERS", "SAVED", "IN CART"];

                      return (
                        <div
                          key={stat.label}
                          className={`flex flex-col gap-2 px-5 ${
                            index !== 0 ? "border-l border-[#D9DEE5]" : ""
                          }`}
                        >
                          <p className="text-[11px] font-medium tracking-wider text-[#6B7280]">
                            {labels[index]}
                          </p>

                          <p className="text-xl font-medium tracking-tight text-[#111827]">
                            {stat.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Recent Orders */}
                <section>
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                        Shopping history
                      </p>

                      <h3 className="mt-2 text-xl font-bold">
                        Recent orders
                      </h3>
                    </div>

                    <button
                      onClick={() => setActiveTab("My orders")}
                      className="flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      View all
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="divide-y font-mono divide-[#E5E7EB] overflow-hidden rounded-xl border border-[#D9DEE5] bg-white">
                    {orders.map((order) => {

                      return (
                        <div
                          key={order.id}
                          className="flex flex-col justify-between gap-4 p-5 transition hover:bg-[#FAFCFE] sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-center gap-4">
                            <div className="flex size-16 shrink-0 items-center justify-center rounded-md bg-[#EEF6FF] text-[#2563EB]">
                              IMG
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs font-bold">
                                Order {order.id}
                              </p>

                              <p className="mt-1 truncate text-sm text-[#374151]">
                                {order.name}
                              </p>

                              <p className="mt-1 text-[11px] text-[#9CA3AF]">
                                {order.date}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <div className="sm:text-right">
                              <p className="text-sm font-bold">
                                {order.price}
                              </p>

                              <span
                                className={`mt-1 inline-block text-[10px] font-semibold ${getStatusStyle(order.status)}`}
                              >
                                {order.status}
                              </span>
                            </div>

                            <button
                              aria-label={`View order ${order.id}`}
                              className="rounded-full border border-[#D9DEE5] p-2 text-[#4B5563] transition hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                            >
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Bottom Information */}
                <section className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  <div className="rounded-xl border border-[#D9DEE5] bg-[#EEF6FF] p-5">
                    <div className="flex items-center justify-between">
                      <MapPin
                        size={20}
                        className="text-[#2563EB]"
                      />

                      <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
                        Default address
                      </span>
                    </div>

                    <h4 className="mt-5 text-sm font-bold">
                      Home address
                    </h4>

                    <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                      No saved address yet. Add an address for faster checkout.
                    </p>

                    <button
                      onClick={() => setActiveTab("Addresses")}
                      className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      Manage addresses
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="rounded-xl border border-[#D9DEE5] bg-white p-5">
                    <div className="flex items-center justify-between">
                      <CreditCard
                        size={20}
                        className="text-[#2563EB]"
                      />

                      <span className="text-[10px] font-medium uppercase tracking-wider text-[#6B7280]">
                        Account details
                      </span>
                    </div>

                    <h4 className="mt-5 text-sm font-bold">
                      Personal information
                    </h4>

                    <div className="flex mt-2 text-xs leading-relaxed text-[#6B7280]">
                      <p className="border-r border-black/40 pr-1 mr-1">Email: {user.email}</p>
                      <p>Phone: {user.phone ? user.phone : "Add number"}</p>
                    </div>

                    <button
                      onClick={() => setActiveTab("Settings")}
                      className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      Edit details
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </section>
              </div>
            ) : (
              <section className="min-h-100 rounded-xl border border-[#D9DEE5] bg-white p-6 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
                  Your account
                </p>

                <h2 className="mt-3 text-2xl font-bold">
                  {activeTab}
                </h2>

                <div className="mt-7 border-t border-[#E5E7EB] py-10">
                  <p className="text-sm text-[#6B7280]">
                    This section is ready for its own content and functionality.
                  </p>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
