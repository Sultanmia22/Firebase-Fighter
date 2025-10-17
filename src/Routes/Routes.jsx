import { createBrowserRouter } from "react-router";
import MainLayouts from "../Layout/MainLayouts";
import Home from "../Pages/Home";
import Abouts from "../Pages/Abouts";
import Profile from "../Pages/Profile";
import SingIn from "../Pages/SingIn";
import SignUp from "../Pages/SignUp";

const router = createBrowserRouter([
  {
    path: "/",
    element:<MainLayouts/>,
    children: [
        {
            index: true,
            element: <Home/>
        },
        {
            path: '/about',
            element: <Abouts/>,
        },
        {
            path: '/profile',
            element:<Profile/>
        },
        {
            path: '/signIn',
            element: <SingIn/>
        },
        {
            path: '/signUp',
            element: <SignUp/>
        }
    ]
  },
]);

export default router