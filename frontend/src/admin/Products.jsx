import AdminLayout from "./AdminLayout";
import { useState, useEffect } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [state, setState] = useState("");
  const [category, setCategory] = useState("");
  const [actualPrice, setActualPrice] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState("");
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/category/");

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadProducts = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/product/");

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addProduct = async () => {
    if (
      !name ||
      !description ||
      !state ||
      !category ||
      !actualPrice ||
      !discountedPrice ||
      !image
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("state", state);
      formData.append("category", category);
      formData.append("actual_price", actualPrice);
      formData.append("discounted_price", discountedPrice);
      formData.append("image", image);

      await axios.post("http://127.0.0.1:8000/product/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product Added Successfully");

      setName("");
      setDescription("");
      setState("");
      setCategory("");
      setActualPrice("");
      setDiscountedPrice("");
      setImage(null);

      loadProducts();
    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert(
        error.response?.data?.detail ||
          JSON.stringify(error.response?.data) ||
          "Failed to add product",
      );
    }
  };

  const updateProduct = async () => {
    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("state", state);
    formData.append("category", category);
    formData.append("actual_price", actualPrice);
    formData.append("discounted_price", discountedPrice);

    if (image) {
      formData.append("image", image);
    }

    await axios.put(`http://127.0.0.1:8000/product/${editingId}`, formData);

    setEditingId(null);

    loadProducts();

    setName("");
    setDescription("");
    setState("");
    setCategory("");
    setActualPrice("");
    setDiscountedPrice("");
    setImage(null);
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/product/${id}`);

    loadProducts();
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
        <h1 className="text-5xl font-bold text-gray-800">Product Management</h1>

        <p className="text-gray-500 mt-2 text-xl">Manage all food products</p>
      </div>

      {/* Add Product */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl p-3 h-14"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            className="border rounded-xl p-3 min-h-[56px] overflow-hidden resize-none"
          />
          <input
            type="text"
            placeholder="State"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="border rounded-xl p-3"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-xl p-3"
          >
            <option value="">Select Category</option>

            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Actual Price"
            value={actualPrice}
            onChange={(e) => setActualPrice(e.target.value)}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            placeholder="Discounted Price"
            value={discountedPrice}
            onChange={(e) => setDiscountedPrice(e.target.value)}
            className="border rounded-xl p-3"
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="border rounded-xl p-3"
          />
        </div>

        <button
          onClick={editingId ? updateProduct : addProduct}
          className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Product List */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="bg-orange-500 rounded-xl p-4 mb-6">
          <h2 className="text-white text-2xl font-bold">Product List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Product Name</th>

                <th className="p-4 text-left">Image</th>

                <th className="p-4 text-center">Update</th>

                <th className="p-4 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">{product.name}</td>

                    <td className="p-4">
                      <img
                        src={`http://127.0.0.1:8000${product.image_url}`}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => {
                          setEditingId(product.id);

                          setName(product.name);
                          setDescription(product.description);
                          setState(product.state);
                          setCategory(product.category);
                          setActualPrice(product.actual_price);
                          setDiscountedPrice(product.discounted_price);
                        }}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                      >
                        Update
                      </button>
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-gray-500">
                    No Products Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Products;
