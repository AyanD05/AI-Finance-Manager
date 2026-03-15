import { Bell } from "lucide-react";
import { UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const { user } = useUser();

  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-white border-b flex items-center justify-end px-8 z-10">
      <div className="flex items-center gap-6">
        <button className="text-gray-600 hover:text-black transition" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-3">
          <div className="leading-tight text-right">
            <p className="text-sm font-medium text-gray-800">
              {user?.firstName || user?.emailAddresses?.[0]?.emailAddress || "User"}
            </p>
            <p className="text-xs text-gray-500">
              {user?.primaryEmailAddress?.emailAddress || ""}
            </p>
          </div>
          <UserButton
            afterSignOutUrl="/sign-in"
            appearance={{
              elements: {
                avatarBox: "w-9 h-9",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;