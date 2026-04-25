import './App.css';
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import DisplayBooks from './Components/DisplayBooks/DisplayBooks.jsx';
import books from '../src/assets/top-rated.js';
import Login from './Components/Auth/Login.jsx';
import Signup from './Components/Auth/Signup.jsx';
import ProtectedRoute from './Components/Auth/ProtectedRoute.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

export default function App(){

  const router = createBrowserRouter([
    { path:"/" , element: <><Navbar/><Outlet/></>,
      children:[
        {path:"", element:<Hero/>},
        {path:"login", element:<Login/>},
        {path:"signup", element:<Signup/>},
        {path:"books", element:(
          <ProtectedRoute requiredRole="READ">
            <DisplayBooks topic="Popular" books={books}/>
          </ProtectedRoute>
        ),
         children:[
           {path:":genre", element:<DisplayBooks/>}
         ]},
      ]}
  ])

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
