import 'bootstrap/dist/css/bootstrap.css';
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import Dashboard from './components/dashboard';
import Cart from './components/cart';
import Rootlayout from './components/rootlayout';


function App() {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<Rootlayout />}>
      <Route index element={<Dashboard />}></Route>
          <Route path='/cart' element={<Cart />}></Route>
    </Route>
  ))

  return (
  <div className='App'>
  <RouterProvider router={router} />
  </div>
  )
}

export default App
