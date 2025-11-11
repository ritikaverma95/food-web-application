import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ClockIcon, ShieldCheckIcon, TruckIcon, ArrowRightIcon } from "@heroicons/react/24/outline";



const LandingPage = () => {
  const navigate = useNavigate();
  const handleOrderNow = () => navigate("/body");

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white relative overflow-hidden">
      {/* Header */}
      <header className="px-4 py-6 max-w-7xl mx-auto">
        <h1 className="text-orange-500 text-3xl font-bold">TastyTrolly</h1>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Order food from your favourite restaurants
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Get your favourite meals delivered to your doorstep in minutes. Choose from thousands of restaurants.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOrderNow}
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg flex items-center gap-2"
            >
              Order Now <ArrowRightIcon className="w-5 h-5" />
            </motion.button>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ClockIcon className="w-7 h-7 text-orange-600" />
                </div>
                <p className="text-sm">Fast Delivery</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShieldCheckIcon className="w-7 h-7 text-orange-600" />
                </div>
                <p className="text-sm">Safe & Secure</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TruckIcon className="w-7 h-7 text-orange-600" />
                </div>
                <p className="text-sm">Live Tracking</p>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Image */}
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=800&fit=crop"
              alt="Food delivery"
              className="rounded-3xl shadow-2xl w-80 md:w-[28rem] object-cover z-0"
            />

          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl text-orange-500 mb-2">500+</p>
              <p className="text-gray-600">Restaurants</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl text-orange-500 mb-2">1M+</p>
              <p className="text-gray-600">Orders Delivered</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl text-orange-500 mb-2">50+</p>
              <p className="text-gray-600">Cities</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl text-orange-500 mb-2">4.8★</p>
              <p className="text-gray-600">Customer Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
