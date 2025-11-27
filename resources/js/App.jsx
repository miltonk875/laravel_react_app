import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Login from "./components/auth/Login";
import Layout from "./components/Layout";
import Home from "./components/pages/Home";
import About from "./components/pages/About";

// Define routes
const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />,
    },
    {
        path: "/dashboard",
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: "about", element: <About /> },
        ],
    },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

