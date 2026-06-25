function ServiceCards() {
  const services = [
    {
      title: "Food Delivery",
      description: "Order from your favorite restaurants",
      icon: "🍔",
    },
    {
      title: "Instamart",
      description: "Groceries delivered in minutes",
      icon: "🛒",
    },
    {
      title: "Dineout",
      description: "Book tables & save more",
      icon: "🍽️",
    },
  ];

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                p-8
                text-center
                cursor-pointer
              "
            >
              <div className="text-5xl mb-5">{service.icon}</div>

              <h3 className="text-2xl font-bold text-gray-800">
                {service.title}
              </h3>

              <p className="text-gray-500 mt-3">{service.description}</p>

              <button
                className="
                  mt-6
                  bg-orange-500
                  hover:bg-orange-600
                  text-white
                  px-6
                  py-2
                  rounded-full
                  transition
                "
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceCards;
