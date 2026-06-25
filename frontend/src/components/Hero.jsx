function Hero() {
  return (
    <section
      className="relative h-[80vh] bg-cover bg-center"
      style={{
        backgroundImage: "url('/hero.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center min-h-[85vh] px-4">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
          Order Food & Groceries
        </h1>

        <h2 className="text-white text-xl sm:text-2xl md:text-4xl font-semibold mt-4">
          Discover Best Restaurants Near You
        </h2>

        <p className="text-gray-200 mt-5 text-base md:text-xl">
          Fast Delivery • Fresh Food • Best Offers
        </p>

        {/* Search Section */}

        <div className="w-full max-w-5xl mt-12 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="📍 Enter Your Location"
            className="
              flex-1
              bg-white
              p-4
              rounded-xl
              shadow-xl
              outline-none
              text-black
            "
          />

          <input
            type="text"
            placeholder="🔍 Search Food, Restaurant..."
            className="
              flex-[2]
              bg-white
              p-4
              rounded-xl
              shadow-xl
              outline-none
              text-black
            "
          />

          <button
            className="
              bg-orange-500
              hover:bg-orange-600
              transition
              text-white
              px-8
              py-4
              rounded-xl
              font-semibold
              shadow-xl
            "
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
