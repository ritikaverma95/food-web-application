// Contact.jsx
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can handle form submission (e.g., API call)
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="w-full font-sans bg-gray-50">
      {/* Hero Section */}
      <section className="bg-orange-500 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact TastyTrolly</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Have questions or feedback? Reach out to us and we’ll get back to you as soon as possible.
        </p>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:flex md:gap-12">
          {/* Form */}
          <div className="md:w-2/3 bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
              <button
                type="submit"
                className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="md:w-1/3 mt-10 md:mt-0 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-700">support@tastytrolly.com</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-700">+91 98765 43210</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-2">Address</h3>
              <p className="text-gray-700">123 Food Street, Bangalore, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Map Section */}
      <section className="py-10">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-semibold mb-4 text-center">Find Us Here</h2>
          <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
            Map Placeholder
          </div>
        </div>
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

export default Contact;
