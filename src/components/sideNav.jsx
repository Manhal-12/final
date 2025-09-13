import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import SidenavList from "./sideNavList";
import axios from "axios";
import { useEffect } from "react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [totalIncome, setTotalIncome] = useState([])
  const [topCustomer, setTopCustomer] = useState([])

  const handleGetIncome = () => {
    axios.get("http://localhost:3000/getIncome/order").then((res) => {
      setTotalIncome(res.data[0].totalIncome)
    })
  }

  const handleTopCustomer = () => {
    axios.get("http://localhost:3000/getTopCustomer/order").then((res) => {
      setTopCustomer(res.data)
    })
  }

  useEffect(() => {
    handleGetIncome()
    handleTopCustomer()
  },[])

  const handleIsOpen = () => setIsOpen(true);
  const handleIsClose = () => setIsOpen(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        style={{ width: isOpen ? "6%" : "30%" }}
        className="bg-orange-600 h-[100vh] relative transition-all duration-300 ease-in-out"
      >
        <div className="flex p-2 relative">
          <i
            style={{ display: isOpen ? "block" : "" }}
            onClick={handleIsClose}
            className="text-white fa-solid fa-chevron-left hidden absolute right-2"
          ></i>

          <i
            style={{ display: isOpen ? "none" : "" }}
            onClick={handleIsOpen}
            className="text-white ml-0 fa-solid fa-chevron-right absolute right-2"
          ></i>
        </div>

        {/* Sidebar Links */}
        <div className="pt-20 flex flex-col gap-y-6 px-4">
          <Link to="/dash">
            <SidenavList icon="fa-home" title="Dashboard" />
          </Link>

          <Link to="/dash/books">
            <SidenavList icon="fa-book" title="Books" />
          </Link>

          <Link to="/dash/add-book">
            <SidenavList icon="fa-plus" title="Add Book" />
          </Link>

          <Link to="/dash/customers">
            <SidenavList icon="fa-user" title="Customers" />
          </Link>

          <Link to="/dash/orders">
            <SidenavList icon="fa-shopping-cart" title="Orders" />
          </Link>

          <Link to="/dash/addOrder">
            <SidenavList icon="fa-shopping-cart" title=" Add Orders" />
          </Link>

          <Link to="/dash/reports">
            <SidenavList icon="fa-chart-bar" title="Reports" />
          </Link>

          <Link to="/dash/settings">
            <SidenavList icon="fa-cog" title="Settings" />
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full p-4 bg-gray-100">
        <div className="bg-orange-400 w-80 h-28 rounded-xl p-5">
            <h1 className="text-3xl font-semibold text-center">Total Income</h1>
            <h1 className="text-3xl font-semibold text-center">${totalIncome}</h1>
        </div>

        <table className="mt-40">
          <thead>
            <tr>
              <th className="px-12 py-4">Customer</th>
              <th className="px-12 py-4">TotalOrder</th>
              <th className="px-12 py-4">TotalSpent</th>
            </tr>
          </thead>
          {
            topCustomer.map((item) => {
              return <tbody>
                <tr>
                  <td className="px-12 py-4 text-center">{item.customer}</td>
                  <td className="px-12 py-4 text-center">{item.orderCount}</td>
                  <td className="px-12 py-4 text-center">${item.totalSpent}</td>
                </tr>
              </tbody>
            })
          }
        </table>
      </div>
    </div>
  );
}

export default Sidebar;
