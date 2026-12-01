import { Outlet, NavLink } from "react-router";
import Vector from "../assets/images/Vector (13).png";
import HomeIcon from "../assets/images/material-symbols_home (1).png";
import PlusIcon from "../assets/images/Vector (14).png";


const AdminLayout = () => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="bg-white p-4 w-64">

        <div  className="flex gap-2 items-center mb-3">
          <img src={Vector} alt="nestFinder-img" className="w-5" />
          <h2 className="text-xl font-bold text-[#1A3C34]">NestFinder Pro</h2>
        </div>

        <div className="mb-3">
          <h2 className="text-[#1A3C34] px-4 text-[15px]">MAIN MENU</h2>
        </div>

        <nav className="flex flex-col">
          <div className="flex gap-2 items-center mb-3 p-2 rounded-lg hover:bg-[#1A3C34] group">
            <img src={HomeIcon} alt="HomeIcon" className="w-5 group-hover:brightness-0 group-hover:invert"/>
            <NavLink to='/admin' className="text-[#1A3C34] text-[14px] group-hover:brightness-0 group-hover:invert">Dashboard</NavLink>
          </div>

          <div className="flex gap-2 items-center mb-3 p-2 rounded-lg hover:bg-[#1A3C34] group">
            <img src={PlusIcon} alt="PlusIcon" className="w-4 group-hover:brightness-0 group-hover:invert"/>
          <NavLink to='/admin/add-property' className="text-[#1A3C34] text-[14px] group-hover:brightness-0 group-hover:invert">Add Property</NavLink>
          </div>
        </nav>
      </aside>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
