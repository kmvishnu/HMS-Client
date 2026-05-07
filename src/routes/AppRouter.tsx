import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { Skeleton } from '../components/ui/Skeleton';
import PageTransition from '../components/layout/PageTransition';

// Lazy load pages
const Home = lazy(() => import('../pages/Home'));
const SearchResults = lazy(() => import('../pages/SearchResults'));
const HotelDetails = lazy(() => import('../pages/HotelDetails'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const MyBookings = lazy(() => import('../pages/MyBookings'));
const BookingConfirm = lazy(() => import('../pages/BookingConfirm'));
const BookingPayment = lazy(() => import('../pages/BookingPayment'));
const BookingSuccess = lazy(() => import('../pages/BookingSuccess'));

const PageLoader = () => (
  <div className="container mx-auto px-6 py-20">
    <Skeleton className="h-12 w-1/3 mb-10" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Skeleton className="h-64 rounded-3xl" />
      <Skeleton className="h-64 rounded-3xl" />
      <Skeleton className="h-64 rounded-3xl" />
    </div>
  </div>
);

const AppRouter: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <PageTransition>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route 
          path="/my-bookings" 
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/booking/confirm" 
          element={
            <ProtectedRoute>
              <BookingConfirm />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/payment" 
          element={
            <ProtectedRoute>
              <BookingPayment />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking/success" 
          element={
            <ProtectedRoute>
              <BookingSuccess />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<div className="p-20 text-center">404 - Page Not Found</div>} />
      </Routes>
      </PageTransition>
    </Suspense>
  );
};

export default AppRouter;
