import { NavLink, Outlet } from "react-router-dom"; // 1. Import Outlet
import { IoMdMenu, IoMdSpeedometer, IoMdList, IoMdCloudDownload, IoMdKey, IoIosPricetag } from "react-icons/io";
import { useLayoutStore } from "./../store/useLayoutStore";
import Topbar from "../components/layout/Topbar";

const menuItems = [
  { name: "Dashboard", path: "dashboard", icon: <IoMdSpeedometer /> },
  { name: "Logs", path: "logs", icon: <IoMdList /> },
  { name: "Data Browser", path: "data", icon: <IoMdCloudDownload /> },
  { name: "API Keys", path: "keys", icon: <IoMdKey /> },
  { name: "Pricing", path: "pricing", icon: <IoIosPricetag /> },

];

export default function UserDashboardLayout() {
  const { isSidebarOpen, toggleSidebar } = useLayoutStore();

  return (
    // 2. Wrap everything in a flex container so the sidebar and content sit side-by-side
    <div className="flex h-screen w-full overflow-hidden">
      
      {/* --- SIDEBAR --- */}
      <div className={`
        ${isSidebarOpen ? "w-64" : "w-0 md:w-20"}
        bg-gray-900 text-white h-screen transition-all duration-300 flex flex-col shrink-0
      `}>
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">VILLAGE API</span>}
          <button onClick={toggleSidebar} className="p-2 hover:bg-slate-800 rounded">
            <IoMdMenu size={24} />
          </button>
        </div>

        <nav className="mt-6 px-3 flex-1">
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
                  {isSidebarOpen && <span className="font-medium whitespace-nowrap">{item.name}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 h-screen overflow-y-auto bg-gray-50">
       <Topbar/>
        <div className="p-6">
          <Outlet />
        </div>

      </main>

    </div>
  );
}