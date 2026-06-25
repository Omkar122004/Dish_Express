import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServiceCards from "../components/ServiceCards";
import FoodCategories from "../components/FoodCategories";
import RestaurantSection from "../components/RestaurantSection";
import Footer from "../components/Footer";

import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/category/");

      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadProducts = async (categoryName) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/product/category/${categoryName}`,
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full overflow-x-hidden bg-gray-50">
      <Navbar />

      <Hero />

      <ServiceCards />

      <FoodCategories categories={categories} loadProducts={loadProducts} />

      <RestaurantSection  />

      <Footer />
    </div>
  );
}

export default Home;
