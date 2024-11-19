import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../components/MainLayout/MainLayout";
import HomePage from "../components/HomePage/HomePage";
import BrandsPage from "../components/BrandsPage/BrandsPage";
import BrandDetails from "../components/BrandDetails/BrandDetails";
import MyProfilePage from "../components/MyProfilePage/MyProfilePage";
import RegistersPage from "../components/RegistersPage/RegistersPage";
import LoginPage from "../components/LoginPage/LoginPage";
import ErrorPage from "../components/ErrorPage/ErrorPage";

const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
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
          element:<BrandDetails></BrandDetails>,
          // loader: ()=> fetch('/brands.json'),
          loader: async({params})=>{
            const res = await fetch('/brands.json')
            const data = await res.json()
            const singleData =data.find(d => d.id == params.id)
            return singleData
          }
        },
        {
          path:'/myProfile',
          element: <MyProfilePage></MyProfilePage>
        },
        {
          path:'/registers',
          element: <RegistersPage></RegistersPage>
        },
        {
          path:'/login',
          element:<LoginPage></LoginPage>
        },
        {
          path:'*',
          element: <ErrorPage></ErrorPage>
        }
      ]
    },
  ]);

  export default router;