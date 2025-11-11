// About.jsx
import React from "react";

const milestones = [
  {
    year: "2025",
    title: "TastyTrolly Launched",
    description:
      "TastyTrolly was started by Rahul & Ritika with a vision to make food ordering and grocery delivery seamless.",
  },
];

const team = [
  {
    name: "Ritika Verma",
    image: "https://res.cloudinary.com/dmg9clz9w/image/upload/WhatsApp_Image_2025-10-24_at_4.10.52_PM_qjv77n.jpg",
    bio: "Ritika drives TastyTrolly’s vision and operations, ensuring a seamless experience for all users.",
  },
  {
    name: "Rahul Bhola",
    image: "https://res.cloudinary.com/dmg9clz9w/image/upload/WhatsApp_Image_2025-10-24_at_4.11.39_PM_qojhv5.jpg",
    bio: "Rahul leads technology at TastyTrolly, building scalable solutions for fast and reliable deliveries.",
  },
];

const About = () => {
  return (
    <div className="w-full font-sans bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-500">TastyTrolly</h1>
          <div className="space-x-6">
            <a href="/body" className="text-gray-700 hover:text-orange-500">Home</a>
            <a href="/about" className="text-gray-700 font-semibold">About</a>
            <a href="/contact" className="text-gray-700 hover:text-orange-500">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-orange-500 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About TastyTrolly
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            TastyTrolly is your go-to platform for ordering delicious meals and groceries from local restaurants and stores, delivered straight to your doorstep.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:flex md:items-center md:gap-12">
          <div className="md:w-1/2">
            <img
              src="https://res.cloudinary.com/dmg9clz9w/image/upload/istockphoto-2158211372-612x612_qfksm8.webp"
              alt="Our Mission"
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              Our mission is to make food ordering and grocery shopping simple, fast, and enjoyable for everyone. 
              We support local restaurants and stores while offering a seamless experience for our users.
            </p>
            <p className="text-gray-700">
              TastyTrolly aims to connect food lovers to a wide variety of cuisines and products, all from the comfort of their home.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-12">Why Choose TastyTrolly?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Your favorite meals and groceries delivered quickly, reliably, and safely.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Wide Variety</h3>
              <p className="text-gray-600">
                Choose from thousands of restaurants, cuisines, and grocery products across cities.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Easy Payment</h3>
              <p className="text-gray-600">
                Secure, hassle-free payment options for a smooth ordering experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-12">Our Journey</h2>
          <div className="relative border-l-2 border-orange-500 ml-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="mb-10 ml-6 relative">
                <span className="absolute -left-5 top-0 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></span>
                <p className="text-sm text-gray-500">{milestone.year}</p>
                <h3 className="text-xl font-bold">{milestone.title}</h3>
                <p className="text-gray-700">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-orange-500 font-semibold">{member.role}</p>
                <p className="text-gray-700 mt-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">Ready to Order?</h2>
        <p className="text-gray-700 mb-6">
          Join thousands of happy customers and enjoy delicious meals and groceries delivered to your doorstep.
        </p>
        <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
          Order Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-white py-10 mt-10 border-t">
        <div className="container mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2025 TastyTrolly. Made with ❤️ by Rahul & Ritika.</p>
          <p className="mt-2">
            <a href="/about" className="hover:text-orange-500">About</a> |{" "}
            <a href="/contact" className="hover:text-orange-500">Contact</a> |{" "}
            <a href="/privacy" className="hover:text-orange-500">Privacy Policy</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
