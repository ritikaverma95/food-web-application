import { useState, useEffect } from "react";

const User = ({ name }) => {
  const [count, setCount] = useState(0);
  const [userInfo, setUserInfo] = useState({
    name: "dummy",
    location: "default",
    avatar_url: "",
  });

  useEffect(() => {
    const fetchUserInfo = async () => {
      const response = await fetch("https://api.github.com/users/Ritika001215");
      const json = await response.json();
      setUserInfo(json); // ✅ Store data into state
    };

    fetchUserInfo(); // ✅ Call the async function
  }, []); // Empty dependency array = run once on mount

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Count Increase</button>

      <h1>Name: {userInfo.name || name}</h1>
      <img
        src={userInfo.avatar_url}
      />
      <h2>Location: {userInfo.location || "Kharar"}</h2>
      <h2>Email: abc@gmail.com</h2>
    </div>
  );
};

export default User;
