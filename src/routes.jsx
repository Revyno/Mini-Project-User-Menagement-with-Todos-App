import Error404 from "./pages/404/404.jsx";
import Login from "./pages/login/login.jsx";
import PrivateRoutes from "./components/privateRoutes/privateRoutes.jsx";
import Signup from "./pages/signup/signup.jsx";
import Tasks from "./pages/tasks/tasks.jsx";
import User from "./pages/user/user.jsx";
import Users from "./pages/users/users.jsx";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    element: <PrivateRoutes />,
    children: [
      {
        path: "/",
        element: <Users />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "user/:id",
        element: <User />,
      },
      {
        path: "tasks",
        element: <Tasks />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "signup",
    element: <Signup />,
  },
  {
    path: "*",
    element: <Error404 />,
  },
]);
