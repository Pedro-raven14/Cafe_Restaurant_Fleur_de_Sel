import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Carte from './pages/Carte'
import Reservation from './pages/Reservation'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'carte', element: <Carte /> },
      { path: 'reservation', element: <Reservation /> },
      { path: 'mentions-legales', element: <Legal /> },
      { path: 'confidentialite', element: <Legal /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
