import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import { Provider } from "react-redux";
import appStore from "./components/utils/appStore";

const App = () => {
  const location = useLocation();

  // Hide main header on landing page
  const hideHeaderOnLanding = location.pathname === "/";

  return (
    <Provider store={appStore}>
      <div className="min-h-screen bg-gray-100">
        {!hideHeaderOnLanding && <Header />}
        <main>
          <Outlet />
        </main>
      </div>
    </Provider>
  );
};

export default App;
