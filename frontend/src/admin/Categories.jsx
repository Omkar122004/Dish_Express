import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";

function Categories() {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const loadCategories = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/category/");

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addCategory = async () => {
    if (!name.trim() || !image) {
      alert("Please enter category name and image");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("image", image);

      await axios.post("http://127.0.0.1:8000/category/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Category Added Successfully");

      setName("");
      setImage(null);

      loadCategories();
    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert(
        JSON.stringify(error.response?.data) ||
          error.message ||
          "Failed to add category",
      );
    }
  };

  const updateCategory = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);

      if (image) {
        formData.append("image", image);
      }

      await axios.put(`http://127.0.0.1:8000/category/${editingId}`, formData);

      setEditingId(null);
      setName("");
      setImage(null);

      loadCategories();

      alert("Category Updated Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCategory = async (id) => {
    // const confirmDelete = window.confirm(
    //   "Are you sure you want to delete this category?",
    // );

    // if (!confirmDelete) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/category/${id}`);

      loadCategories();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-3 mb-8">
          <div className="max-w-7xl mx-auto px-6 py-5">
            <h1 className="text-5xl font-bold text-gray-800">
              Category Management
            </h1>
            <p className="text-gray-500 mt-2 text-xl">
              Manage all food categories
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          {/* Add Category Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-5">Add New Category</h2>

            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter Category Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                className="border border-gray-300 rounded-xl p-3"
              />

              <button
                onClick={editingId ? updateCategory : addCategory}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
              >
                {editingId ? "Update Category" : "Add Category"}
              </button>
            </div>
          </div>

          {/* Categories Table */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="bg-orange-500 px-6 py-4 rounded-xl mb-10">
              <h2 className="text-white text-xl font-semibold">
                Category List
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left p-4 font-semibold">ID</th>

                    <th className="text-left p-4 font-semibold">
                      Category Name
                    </th>

                    <th className="text-center p-4 font-semibold">Image</th>

                    <th className="text-center p-4 font-semibold">Update</th>

                    <th className="text-center p-4 font-semibold">Delete</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.length > 0 ? (
                    categories.map((category) => (
                      <tr
                        key={category.id}
                        className="border-t hover:bg-gray-50"
                      >
                        <td className="p-4">{category.id}</td>

                        <td className="p-4 font-medium">{category.name}</td>

                        <td className="p-4 text-center">
                          <img
                            src={`http://127.0.0.1:8000/uploads/${category.image}`}
                            alt={category.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        </td>

                        <td className="p-4 text-center">
                          <button
                            onClick={() => {
                              setEditingId(category.id);
                              setName(category.name);
                            }}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                          >
                            Update
                          </button>
                        </td>

                        <td className="p-4 text-center">
                          <button
                            onClick={() => deleteCategory(category.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="text-center py-10 text-gray-500"
                      >
                        No Categories Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Categories;
