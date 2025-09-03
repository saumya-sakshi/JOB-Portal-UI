import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Contact from './components/Contact';

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Navbar /><Home /></>,
  },
  {
    path: '/contact',
    element: <><Navbar /><Contact /></>,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
