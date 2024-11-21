import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/MainLayout/MainLayout";
import HomePage from "../components/HomePage/HomePage";
import BrandsPage from "../components/BrandsPage/BrandsPage";
import BrandDetails from "../components/BrandDetails/BrandDetails";
import MyProfilePage from "../components/MyProfilePage/MyProfilePage";
import RegistersPage from "../components/RegistersPage/RegistersPage";
import LoginPage from "../components/LoginPage/LoginPage";
import ErrorPage from "../components/ErrorPage/ErrorPage";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";
import UpdateProfile from "../components/UpdateProfile/UpdateProfile";
import AboutDev from "../components/AboutDev/AboutDev";

const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      errorElement: <ErrorPage></ErrorPage>,
      children: [
        {
          path:'/',
          element: <HomePage></HomePage>,
          loader: async()=> {
            const res = await fetch('/brands.json')
            const ToBrands = await res.json()
            return ToBrands
          }
        },
        {
          path:'/brands',
          element: <BrandsPage></BrandsPage>,
          loader: ()=> fetch('/brands.json')
        },
        {
          path:'/brands/:id',
          element:<PrivateRoute><BrandDetails></BrandDetails></PrivateRoute>,
          loader: async({params})=>{
            const res = await fetch('/brands.json')
            const data = await res.json()
            const singleData =data.find(d => d.id == params.id)
            return singleData
          }
        },
        {
          path:'/myProfile',
          element: <PrivateRoute><MyProfilePage></MyProfilePage></PrivateRoute>
        },
        {
          path:'/register',
          element: <RegistersPage></RegistersPage>
        },
        {
          path:'/login',
          element:<LoginPage></LoginPage>
        },
        {
          path:'/updateProfile',
          element: <UpdateProfile></UpdateProfile>
        },
        {
          path:'/aboutDev',
          element: <AboutDev></AboutDev>
        }
      ]
    },
  ]);

  export default router;