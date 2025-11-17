import * as React from 'react';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, useTheme } from '@mui/material/styles';
import Home from './components/home';
import Dashboard from './components/masonry';
import Layout from './layout/layout';
import ThemeConfig from './utils/themeConfig';

const router = createBrowserRouter([
    {
        path:'/',
        element:<Home />,
        children:[
            {
              path:'dashboard',
              element:<Dashboard />
            }
        ]
    }
]);

export default function App(){
      return(
           <>
              <ThemeConfig>
                  <Layout>
                     <RouterProvider router={router} />
                   </Layout>
              </ThemeConfig>
            </>
      )
}