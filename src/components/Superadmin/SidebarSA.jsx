import React from "react";
import { Users, UserCog, LogOut, Building } from "lucide-react";
import { NavLink } from "react-router-dom";
import thriveLogo from "../../assets/img/thriveLogo.svg";

const navItems = [
  {
    name: "Users",
    icon: Users,
    path: "/superadmin/users",
  },
  {
    name: "Admins",
    icon: UserCog,
    path: "/superadmin/admins",
  },
];

const SidebarSA = () => {
  return (
    <aside className="h-screen flex flex-col justify-between bg-white shadow-lg w-64">
      <div className="flex items-center px-4 py-4 border-b space-x-5">
        <img src={thriveLogo} alt="Thrive Logo" className="w-[2.5rem] h-[2.5rem]" />
        <span className="text-xl font-bold text-black">
          Superadmin
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-2 mt-6 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors font-medium ${
                  isActive
                    ? "bg-black text-white"
                    : "text-black hover:bg-gray-100"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="ml-1">
                {item.name}
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t">
        <button
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 transition-colors font-medium"
        >
          <LogOut className="w-5 h-5 text-red-500" />
          <span className="ml-1 text-red-500">
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
};

export default SidebarSA;
