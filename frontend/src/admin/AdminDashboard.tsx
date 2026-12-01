import { NavLink } from "react-router";
import { ArrowUp, ArrowDown } from "lucide-react";
import HoustonP from "../assets/images/image 279.png";
import MapleW from "../assets/images/image 279 (1).png";
import Victoria from "../assets/images/image 279 (2).png";
import ParkV from "../assets/images/image 279 (3).png";

const AdminDashboard = () => {
  const stats = [
    { id: 1, title: "Total Properties", value: 240, change: 13 },
    { id: 2, title: "Total Users", value: 1240, change: 10 },
    { id: 3, title: "Active Listings", value: 186, change: 5 },
    { id: 4, title: "Pending Properties", value: 43, change: -5 },
  ];

  const recentProperties = [
    {
      id: 1,
      image: HoustonP,
      name: "Houston Park And Garden",
      type: "Villa",
      location: "Atan Ota, Ogun Nigeria",
      price: 8000000,
      listing: "For Sale",
    },
    {
      id: 2,
      image: MapleW,
      name: "Maplewood Family Estate",
      type: "Duplex",
      location: "Lekki, Lagos Nigeria",
      price: 4000000,
      listing: "For Sale",
    },
    {
      id: 3,
      image: Victoria,
      name: "Victoria Bay Luxury Apartment",
      type: "Apartment",
      location: "Ikoyi, Lagos Nigeria",
      price: 3000000,
      listing: "Pending",
    },
    {
      id: 4,
      image: ParkV,
      name: "Park View Garden Residence",
      type: "Apartment",
      location: "Abeokuta, Ogun Nigeria",
      price: 8000000,
      listing: "Draft",
    },
  ];

  return (
    <div>
      <h1 className="mb-10 text-[#1A3C34] p-4 font-semibold bg-white">
        Dashboard
      </h1>

      {/* stats card */}

      <section className="px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-[#1A3C34] font-semibold">Dashboard</h2>
            <p className="text-[10px]">welcome back, Admin</p>
          </div>

          <button
            type="button"
            className="bg-[#1A3C34] text-white p-2 rounded-lg text-[12px]"
          >
            <NavLink to='/admin/add-property'>Add Property</NavLink>
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-8 ">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="border border-[#1A3C34] rounded-lg p-3"
            >
              <h2 className="font-semibold mb-3">{stat.title}</h2>

              <div className="flex items-end gap-1">
                <p className="font-semibold text-xl text-[#1A3C34]">
                  {stat.value.toLocaleString()}
                </p>
                <span
                  className={`flex items-center text-[12px] ${stat.change > 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {stat.change > 0 ? (
                    <ArrowUp size={16} />
                  ) : (
                    <ArrowDown size={16} />
                  )}
                  {Math.abs(stat.change)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Table */}

      <section className="px-6 py-2 mx-4 mt-4 rounded-sm bg-white">
        <h2 className="font-semibold mb-4 text-[18px]">Recent Properties</h2>

        <table className="w-full border-separate border-spacing-0">
          <thead className="bg-[#B1FFED] text-[#1A3C34] rounded-lg text-center ">
            <tr>
              <th className="font-medium p-2 rounded-l-lg">Property</th>
              <th className="font-medium">Type</th>
              <th className="font-medium">Location</th>
              <th className="font-medium">Price</th>
              <th className="font-medium">Listing</th>
              <th className="font-medium rounded-r-lg">Actions</th>
            </tr>
          </thead>

          <tbody className="[&_td]:border-b [&_td]:border-[#F3EBE7] [&_td]:p-4">
            {recentProperties.map((property) => (
              <tr key={property.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-12 h-12 border border-solid border-[#E5E7EB] p-1 rounded-md object-cover"
                    />

                    <span className="font-semibold text-[14px] w-35">{property.name}</span>
                  </div>
                </td>

                <td className="text-center text-[12px]">{property.type}</td>

                <td className="w-32 text-center text-[12px]">{property.location}</td>

                <td className="font-semibold text-[#1A3C34] text-center text-[14px]">
                  {property.price.toLocaleString("en-NG", {
                    style: "currency",
                    currency: "NGN",
                    maximumFractionDigits: 0,
                  })}
                </td>

                <td className=" text-[12px]">
                    <div className="flex justify-center items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                          property.listing === "For Sale" ? "bg-green-500" 
                          : property.listing === "Pending" ? "bg-yellow-500"
                          : "bg-gray-400"
                        }`}
                      ></span>

                      <span>{property.listing}</span>
                      </div>
                </td>

                <td className="text-center text-[12px]">
                  <button className="text-[#21C45D]">Edit</button>
                  <span className="text-[#21C45D]"> / </span>
                  <button className="text-[#FF0000]">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
