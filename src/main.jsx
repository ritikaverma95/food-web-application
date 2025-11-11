import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import "./App.css"; // Tailwind base styles
import App from "./App.jsx";
import Body from "./components/Body.jsx";
import About from "./components/About.jsx";
import Contact from "./components/contact.jsx";
import Cart from "./components/Cart.jsx";
import Restromenu from "./components/Restromenu.jsx";
import Landing from "./components/Landing.jsx";
import Error from "./components/Error.jsx";
import Checkout  from "./components/checkout.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Lazy load Grocery
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Landing /> }, // Use Landing here
      { path: "/body", element: <Body /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "cart", element: <Cart /> },
      { path: "restaurants/:resID", element: <Restromenu /> },
      { path:"/checkout" ,element:<Checkout/>}
    ],
    errorElement: <Error />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={appRouter} />
  </React.StrictMode>
);