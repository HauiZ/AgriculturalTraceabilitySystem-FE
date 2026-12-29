import { createBrowserRouter } from 'react-router-dom'
import SiteLayout from '@/layouts/SiteLayout'
import Home from '@/pages/Home'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    children: [{ index: true, element: <Home /> }],
  },
])
