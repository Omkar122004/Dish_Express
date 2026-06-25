import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderTree,
  Package,
  ShoppingCart,
  Users,
  LogOut,
} from "lucide-react";

function AdminLayout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white shadow-lg overflow-y-auto">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-orange-500">
            🍔 Dish Express
          </h1>
          <p className="text-gray-400 text-sm">Admin Panel</p>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 transition"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/admin/categories"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 transition"
          >
            <FolderTree size={20} />
            Categories
          </Link>

          <Link
            to="/admin/products"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 transition"
          >
            <Package size={20} />
            Products
          </Link>

          <Link
            to="/admin/orders"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 transition"
          >
            <ShoppingCart size={20} />
            Orders
          </Link>

          <Link
            to="/admin/users"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-orange-500 transition"
          >
            <Users size={20} />
            Users
          </Link>

          <button
            onClick={logout}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-500 transition w-full text-left"
          >
            <LogOut size={20} />
            Logout
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 ml-64">
        <div className="bg-white shadow-sm p-5">
          <h1 className="text-2xl font-bold text-gray-800">
            Dish Express Admin
          </h1>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default AdminLayout;
