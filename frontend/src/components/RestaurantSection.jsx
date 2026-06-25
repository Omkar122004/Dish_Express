function RestaurantSection() {
  return (
    <div className="px-20 py-10">
      <h2 className="text-4xl font-bold mb-8">Popular Restaurants</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <img src="/food.jpg" alt="" className="h-52 w-full object-cover" />

            <div className="p-4">
              <h3 className="font-bold text-xl">Restaurant {item}</h3>

              <p className="text-gray-500">Fast Food • Pizza</p>

              <p className="mt-2 text-green-600">★ 4.5</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantSection;
