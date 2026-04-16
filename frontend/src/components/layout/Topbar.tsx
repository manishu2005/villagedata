import { FaBell, FaUserCircle } from "react-icons/fa";
import { useCurrentUser } from "../../api/hooks";

const Topbar = () => {
  const { data: user } = useCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/signin";
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-white shadow-sm border-b">
      
      {/* LEFT */}
      <h2 className="font-semibold text-gray-800 text-lg">
        Dashboard
      </h2>

      {/* RIGHT */}
      <div className="flex items-center gap-6">

        {/* 🔔 Notification */}
        <FaBell className="text-gray-600 cursor-pointer" />

        {/* 👤 User Section */}
        <div className="flex items-center gap-3">

          <FaUserCircle size={28} className="text-gray-600" />

          <div className="flex flex-col leading-tight">
            
            {/* 🔥 NAME */}
            <span className="text-sm font-semibold text-gray-800">
              {user?.name || "User"}
            </span>

            {/* 🔥 ROLE (ONLY ADMIN) */}
            {user?.role === "admin" && (
              <span className="text-xs text-blue-500">
                Admin
              </span>
            )}
          </div>

          {/* 🔥 LOGOUT */}
          <button
            onClick={handleLogout}
            className="ml-3 text-xs text-red-500 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Topbar;