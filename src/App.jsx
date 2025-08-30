import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import About from './pages/About';
import MoviesDetail from './pages/MoviesDetail';
import { GetMovies } from './api/GetMovies';
import { GetMoviesDetail } from './api/GetMoviesDetail';

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true, // This is the default "/" route
          element: <About />,
        },
        {
          path: 'home', // relative path
          element: <Home />,
          loader: GetMovies
        },
        {
          path: 'about', // relative path
          element: <About />
        },
        {
          path: 'home/:movieId', // relative path for details
          element: <MoviesDetail />,
          loader: GetMoviesDetail
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}
