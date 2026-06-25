import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Heart,
  Search,
  Star,
  ShoppingCart,
  Leaf,
} from "lucide-react";

function CategoryProducts() {
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    loadProducts();
  }, [categoryName]);

  const loadProducts = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/product/category/${categoryName}`,
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search !== "") {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (sortBy === "low") {
      data.sort(
        (a, b) => Number(a.discounted_price) - Number(b.discounted_price),
      );
    }

    if (sortBy === "high") {
      data.sort(
        (a, b) => Number(b.discounted_price) - Number(a.discounted_price),
      );
    }

    return data;
  }, [products, search, sortBy]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}

      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="w-full px-6 lg:px-12 py-5">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-4">
            {/* Back Button */}
            <Link
              to="/home"
              className="flex items-center gap-2 text-orange-500 font-semibold whitespace-nowrap"
            >
              <ArrowLeft size={20} />
              Back
            </Link>

            {/* Category Details */}
            <div className="min-w-[180px]">
              <h1 className="text-2xl lg:text-3xl font-bold">{categoryName}</h1>

              <p className="text-gray-500 text-sm">
                {filteredProducts.length} Items
              </p>
            </div>

            {/* Search */}
            <div className="relative flex-1 min-w-[250px]">
              <Search
                size={20}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-gray-100 border border-gray-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 min-w-[180px]"
            >
              <option value="default">Sort By</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products */}

      <div className="w-full px-6 md:px-12 lg:px-20 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <h2 className="text-3xl font-bold text-gray-500">
                No Products Found
              </h2>

              <p className="text-gray-400 mt-3">
                Try searching another product.
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const discount = Math.round(
                ((Number(product.actual_price) -
                  Number(product.discounted_price)) /
                  Number(product.actual_price)) *
                  100,
              );

              return (
                <div
                  key={product.id}
                  className={`
bg-white
rounded-3xl
overflow-hidden
shadow-md
transition-all
duration-300
${
  product.state === "Unavailable"
    ? "opacity-50 cursor-not-allowed"
    : "hover:shadow-2xl hover:-translate-y-2"
}
`}
                >
                  {/* Image */}
                  <div className="relative">
                    <img
                      src={`http://127.0.0.1:8000/uploads/${product.image}`}
                      alt={product.name}
                      className="w-full h-64 object-cover"
                    />

                    {product.state === "Unavailable" && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-6 py-3 rounded-full font-bold text-lg">
                          Out of Stock
                        </span>
                      </div>
                    )}

                    {/* Discount Badge */}

                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {discount}% OFF
                    </div>

                    {/* Wishlist */}

                    <button
                      className="
              absolute
              top-4
              right-4
              bg-white
              p-2
              rounded-full
              shadow-lg
              hover:bg-red-100
            "
                    >
                      <Heart size={20} />
                    </button>

                    {/* Veg */}

                    <div
                      className="
              absolute
              bottom-4
              left-4
              bg-green-500
              text-white
              px-3
              py-1
              rounded-full
              flex
              items-center
              gap-2
              text-sm
            "
                    >
                      <Leaf size={16} />
                      Veg
                    </div>
                  </div>

                  {/* Content */}

                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-2xl font-bold">{product.name}</h2>

                        <p className="text-gray-500 mt-2 line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      <div
                        className="
                bg-green-600
                text-white
                px-3
                py-1
                rounded-lg
                flex
                items-center
                gap-1
              "
                      >
                        <Star size={16} fill="white" />
                        4.5
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                      <span className="text-3xl font-bold text-orange-500">
                        ₹{product.discounted_price}
                      </span>

                      <span className="line-through text-gray-400">
                        ₹{product.actual_price}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-gray-500 text-sm">
                      <span>⏱ 25-30 mins</span>

                      <span>🚚 Free Delivery</span>
                    </div>

                    <button
                      disabled={product.state === "Unavailable"}
                      className={`
w-full
mt-6
rounded-xl
py-3
font-semibold
flex
justify-center
items-center
gap-2
transition

${
  product.state === "Unavailable"
    ? "bg-gray-400 text-white cursor-not-allowed"
    : "bg-orange-500 hover:bg-orange-600 text-white"
}
`}
                    >
                      <ShoppingCart size={20} />

                      {product.state === "Unavailable"
                        ? "Unavailable"
                        : "Add to Cart"}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Floating Cart Button */}
      <button
        className="
          fixed
          bottom-6
          right-6
          bg-orange-500
          hover:bg-orange-600
          text-white
          rounded-full
          shadow-2xl
          p-5
          transition
          duration-300
          hover:scale-110
          z-50
        "
      >
        <ShoppingCart size={28} />
      </button>
    </div>
  );
}

export default CategoryProducts;
