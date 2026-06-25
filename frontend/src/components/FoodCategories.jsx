import { useNavigate } from "react-router-dom";

function FoodCategories({ categories = [] }) {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-10 py-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        Browse Categories
      </h2>

      {categories.length === 0 ? (
        <div className="text-center text-gray-500">No Categories Found</div>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => navigate(`/category/${category.name}`)}
              className="cursor-pointer"
            >
              <img
                src={`http://127.0.0.1:8000/uploads/${category.image}`}
                alt={category.name}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg hover:scale-105 transition"
              />

              <p className="text-center mt-2 font-semibold">{category.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FoodCategories;
