import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './assets/components/navbar.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import useAuth from './context/useAuth.js';
import About from './pages/About.jsx';
import Ai from './pages/Ai.jsx';
import Chat from './pages/Chat.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Products from './pages/Products.jsx';
import Register from './assets/components/hooks/Register.jsx';
import Service from './pages/Service.jsx';
import Task from './pages/task.jsx';
import './App.css';

const RequireAuth = () => {
  const { status, sessionError } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <main className="route-page" role="status">Checking your session...</main>;
  }

  if (status === 'error') {
    return <main className="route-page auth-error" role="alert">{sessionError}</main>;
  }

  if (status !== 'authenticated') {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  return <Outlet />;
};

const GuestOnly = () => {
  const { status } = useAuth();

  if (status === 'loading') {
    return <main className="route-page" role="status">Checking your session...</main>;
  }

  if (status === 'authenticated') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

const AppRoutes = () => {
  const { status, sessionError } = useAuth();

  if (status === 'error') {
    return <main className="route-page auth-error" role="alert">{sessionError}</main>;
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<RequireAuth />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tasks" element={<Task />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/ai" element={<Ai />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
