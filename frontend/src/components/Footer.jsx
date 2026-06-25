function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div>
            <h1 className="text-3xl font-bold text-orange-500">
              🍔 Dish Express
            </h1>

            <p className="mt-4 text-gray-400 text-sm leading-6">
              Order your favorite food from top restaurants and get fast
              delivery at your doorstep.
            </p>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Company</h2>

            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">About Us</li>

              <li className="hover:text-white cursor-pointer">Careers</li>

              <li className="hover:text-white cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Services</h2>

            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white cursor-pointer">Food Delivery</li>

              <li className="hover:text-white cursor-pointer">
                Online Ordering
              </li>

              <li className="hover:text-white cursor-pointer">
                Restaurant Partner
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Contact</h2>

            <ul className="space-y-2 text-gray-400">
              <li>📧 support@dishexpress.com</li>
              <li>📞 +91 9876543210</li>
              <li>📍 Pune, Maharashtra</li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2026 Dish Express. All Rights Reserved.</p>

          <div className="flex gap-5 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-white">Facebook</span>

            <span className="cursor-pointer hover:text-white">Instagram</span>

            <span className="cursor-pointer hover:text-white">Twitter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
