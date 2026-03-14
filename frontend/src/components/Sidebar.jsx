import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  LineChart,
  Target,
  Bot,
  FileText,
  Settings
} from "lucide-react";

const Sidebar = () => {

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Transactions", icon: Receipt, path: "/transactions" },
    { name: "Analytics", icon: LineChart, path:"/analytics"},
    { name: "Goals", icon: Target,path:"/goals" },
    { name: "AI Advisor", icon: Bot, path:"/AI" },
    { name: "Reports", icon: FileText,path:"/reports" },
    { name: "Settings", icon: Settings,path:"/settings" }
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r p-6 flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-teal-500 text-white p-2 rounded-lg">
          💰
        </div>
        <h1 className="text-lg font-semibold">AI Finance</h1>
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-2">
        {menu.map((item, index) => {
          const Icon = item.icon;

          if (item.path) {
            return (
              <Link
                key={index}
                to={item.path}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          } else {
            return (
              <button
                key={index}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition"
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          }
        })}
      </nav>

    </div>
  );
};

export default Sidebar;