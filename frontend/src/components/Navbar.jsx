import { Bell, Search, User } from "lucide-react";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-white border-b flex items-center justify-end px-8 z-10">

      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="text-gray-600 hover:text-black transition">
          <Bell size={20} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="bg-teal-500 text-white p-2 rounded-full">
            <User size={18} />
          </div>

          <div className="leading-tight">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-gray-500">Premium User</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;