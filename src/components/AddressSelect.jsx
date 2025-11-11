import { useState } from "react";

const AddressSelect = ({ onDetailsSelect }) => {
  const [selectedAddress, setSelectedAddress] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [addresses, setAddresses] = useState([
    "123, Green Park, New Delhi",
    "B-45, Sector 12, Noida",
    "221B Baker Street, London",
  ]);

  const handleAddAddress = () => {
    if (newAddress.trim() === "") {
      alert("Please enter an address");
      return;
    }
    setAddresses([...addresses, newAddress]);
    setSelectedAddress(newAddress);
    setNewAddress("");
    onDetailsSelect({ address: newAddress, phone });
  };

  const handleSelect = (addr) => {
    setSelectedAddress(addr);
    onDetailsSelect({ address: addr, phone });
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Allow only digits and limit to 10 characters
    if (/^\d{0,10}$/.test(value)) {
      setPhone(value);
      onDetailsSelect({ address: selectedAddress, phone: value });
    }
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-5 space-y-4">
      <h2 className="text-lg font-semibold text-gray-700 mb-2">
        📍 Choose Delivery Address
      </h2>

      {/* Address List */}
      <div className="space-y-2">
        {addresses.map((addr, i) => (
          <label
            key={i}
            className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer ${
              selectedAddress === addr ? "border-orange-500 bg-orange-50" : "border-gray-200"
            }`}
          >
            <input
              type="radio"
              checked={selectedAddress === addr}
              onChange={() => handleSelect(addr)}
            />
            <span>{addr}</span>
          </label>
        ))}
      </div>

      {/* Add New Address */}
      <div>
        <input
          type="text"
          placeholder="Add new address..."
          value={newAddress}
          onChange={(e) => setNewAddress(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 w-full mb-2"
        />
        <button
          onClick={handleAddAddress}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg w-full"
        >
          Add Address
        </button>
      </div>

      {/* Phone Number Input */}
      <div>
        <label className="block text-gray-700 font-medium mb-1">📞 Contact Number</label>
        <input
          type="text"
          placeholder="Enter 10-digit phone number"
          value={phone}
          onChange={handlePhoneChange}
          className="border border-gray-300 rounded-lg px-3 py-2 w-full"
        />
      </div>
    </div>
  );
};

export default AddressSelect;
