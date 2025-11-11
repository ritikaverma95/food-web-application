import { useState } from "react";
import AddressSelect from "./AddressSelect";

const Checkout = () => {
  const [details, setDetails] = useState({ address: "", phone: "" });

  const handleConfirm = () => {
    if (!details.address || !details.phone) {
      alert("⚠️ Please enter both address and phone number before checkout!");
      return;
    }

    if (details.phone.length !== 10) {
      alert("📞 Please enter a valid 10-digit phone number.");
      return;
    }

    alert(`✅ Order confirmed!
Delivering to: ${details.address}
Contact: ${details.phone}`);
  };

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
          🧾 Checkout Summary
        </h1>

        {/* Address + Phone */}
        <AddressSelect onDetailsSelect={setDetails} />

        {/* Rest of checkout details here... */}

        <div className="mt-8 text-center">
          <button
            onClick={handleConfirm}
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg"
          >
            Confirm & Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
