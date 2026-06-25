import AdminLayout from "./AdminLayout";

function AdminDashboard() {
  return (
    <AdminLayout>
      {/* Dashboard Title */}
      <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
        <h1 className="text-5xl font-bold text-gray-800">Dashboard</h1>

        <p className="text-gray-500 mt-2 text-xl">
          Welcome to the Dish Express Admin Panel
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">Total Users</h2>

          <p className="text-4xl font-bold text-blue-600 mt-3">0</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">Total Categories</h2>

          <p className="text-4xl font-bold text-orange-600 mt-3">0</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">Total Products</h2>

          <p className="text-4xl font-bold text-green-600 mt-3">0</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">Total Orders</h2>

          <p className="text-4xl font-bold text-purple-600 mt-3">0</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>

        <p className="text-gray-500">No recent activity available.</p>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;
