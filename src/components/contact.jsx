import React, { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  setStatus("Sending...");

  const templateParams = {
    name: formData.name,
    email: formData.email,
    message: formData.message,
    time: new Date().toLocaleString(),
    title: "New Contact Message", // because your subject uses {{title}}
  };

  emailjs
    .send(
      "service_5vgmx3e",     // ✅ Your Service ID
      "template_j2lyw94",    // ✅ Your Template ID
      templateParams,
      "U8f4qRN3bcgNK9Bin"    // ✅ Your Public Key
    )
    .then(
      (result) => {
        console.log("Email sent:", result.text);
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      },
      (error) => {
        console.error("EmailJS error:", error);
        setStatus("Failed to send message. Try again.");
      }
    );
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
                name="name" // Matches {{name}} in template
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                name="email" // Matches {{email}} in template
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                name="message" // Matches {{message}} in template
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
              <button
                type="submit"
                disabled={status === "Sending..."}
                className={`bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition ${
                  status === "Sending..." ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {status === "Sending..." ? "Sending..." : "Send Message"}
              </button>
              {status && status !== "Sending..." && (
                <p className="mt-2 text-gray-700">{status}</p>
              )}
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
