// components/layout/Sidebar.tsx

import { NavLink } from "react-router-dom";
import { IoMdMenu, IoMdSpeedometer, IoMdPeople, IoMdList, IoMdCloudDownload,IoIosSettings,IoMdKey   } from "react-icons/io";
import { useLayoutStore } from "../../store/useLayoutStore";

const menuItems = [
    {name:"Dashboard", path:"/", icon:<IoMdSpeedometer/>},
    {name:"Users", path:"/admin/users", icon:<IoMdPeople/>},
    {name:"Logs", path:"/admin/logs", icon:<IoMdList/>},
    {name:"DashData Browserboard", path:"/admin/data", icon:<IoMdCloudDownload/>},
    {name:"API Keys", path:"/admin/keys", icon:<IoMdKey />},
    // {name:"API Keys", path:"/keys", icon:<IoMdKey />},


]
export default function Sidebar() {
const { isSidebarOpen, toggleSidebar } = useLayoutStore();

  return (
  <div className={`
    ${isSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0 w-0 md:w-20"}
    fixed md:relative z-30 bg-gray-900 text-white h-screen transition-all duration-300
  `}>
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        {isSidebarOpen && <span className="font-bold text-xl tracking-tight">VILLAGE API</span>}
        <button onClick={toggleSidebar} className="p-2 hover:bg-slate-800 rounded">
          <IoMdMenu size={24} />
        </button>
      </div>

     <nav className="mt-6 px-3">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink 
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-4 p-3 rounded-lg transition-colors
                  ${isActive ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}
                `}
              >
                <span className="text-xl">{item.icon}</span>
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}