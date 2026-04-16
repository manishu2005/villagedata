import Sidebar from './Sidebar'
import Topbar from './Topbar'
import Breadcrumb from './Breadcrumb'
import { useLayoutStore } from '../../store/useLayoutStore';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import { useNotificationStore } from '../../store/useNotificationStore.ts';
import { useEffect } from 'react';


export default function Layout({children}:any){
  const addNotification = useNotificationStore((state: any) => state.addNotification);
useEffect(() => {
 const socket = io(import.meta.env.VITE_API_URL.replace('/api/v1', '')); // Connect when component mounts

  socket.emit("join-room", "admin-room");

  socket.on("new-user-registration", (data) => {
    toast.success(`New Registration: ${data.businessName}`, { icon: '🔔' });
    addNotification({
      id: data.id,
      message: `New account request from ${data.email}`,
      time: new Date().toLocaleTimeString(),
    });
  });

  return () => {
    socket.disconnect(); // Proper cleanup
  };
}, [addNotification]);

  const { isSidebarOpen, toggleSidebar } = useLayoutStore();
    return(
        
        <div className='flex min-h-screen bg-gray-50'>
       {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-20 md:hidden backdrop-blur-sm" 
          onClick={toggleSidebar} // Calls the toggle function to close it
        />
      )}
            <Sidebar/>
            <div className='flex-1 flex flex-col transition-all duration-300'>
                <Topbar/>
               <main className="p-6">
          <Breadcrumb />
          <div className="mt-4">
            {children}
          </div>
        </main>
            </div>
        </div>
    )
}