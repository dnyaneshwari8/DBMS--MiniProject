import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { BookingProvider } from './contexts/BookingContext';
import { ToastProvider } from './components/Toast';

import Header from './components/Header';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ShowsList from './pages/shows/ShowsList';
import ShowDetail from './pages/shows/ShowDetail';
import MovieDetail from './pages/movies/MovieDetail';
import BookingPage from './pages/BookingPage';

import AdminDashboard from './pages/admin/Dashboard';
import OwnerDashboard from './pages/owner/Dashboard';
import UserDashboard from './pages/user/Dashboard';
import Profile from './pages/Profile';
import AddMovie from './pages/admin/AddMovie';

import Theaters from './pages/Theaters';
import TheaterDetails from './pages/TheaterDetails';

// 🔐 Protected Route
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, loading, hasRole } = useAuth();

  if (loading) return <Loader fullScreen />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// 🧱 Layout
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

// 🚀 Routes
const AppContent = () => {
  return (
    <Router>
      <Routes>

        {/* 🌐 PUBLIC ROUTES */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/movies" element={<Layout><ShowsList /></Layout>} />
        <Route path="/movies/:id" element={<Layout><MovieDetail /></Layout>} />
        <Route path="/shows/:id" element={<Layout><ShowDetail /></Layout>} />

        <Route path="/theaters" element={<Layout><Theaters /></Layout>} />
        <Route path="/theaters/:id" element={<Layout><TheaterDetails /></Layout>} />

        {/* 🎟 BOOKING (FIXED - ONLY ONE ROUTE) */}
        <Route
          path="/booking/:showId"
          element={
            <ProtectedRoute>
              <Layout>
                <BookingPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* 👤 PROFILE */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout><Profile /></Layout>
            </ProtectedRoute>
          }
        />

        {/* 🛠 ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Layout><AdminDashboard /></Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-movie"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Layout><AddMovie /></Layout>
            </ProtectedRoute>
          }
        />

        {/* 🏢 OWNER */}
        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute requiredRole="OWNER">
              <Layout><OwnerDashboard /></Layout>
            </ProtectedRoute>
          }
        />

        {/* 👤 USER */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute requiredRole="USER">
              <Layout><UserDashboard /></Layout>
            </ProtectedRoute>
          }
        />

        {/* ❌ FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
};

// 🎯 MAIN APP
const App = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <BookingProvider>
          <AppContent />
        </BookingProvider>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;