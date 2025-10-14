import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import { Provider } from "react-redux";
import appStore from "./components/utils/appStore";

const App = () => {
  return (
    <Provider store={appStore}>
      <div className="min-h-screen bg-gray-100">
        <Header />
        {/* Router will render child routes here */}
        <main>
          <Outlet />
        </main>
      </div>
    </Provider>
  );
};

export default App;