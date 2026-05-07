import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface BookingGuardProps {
  children: React.ReactNode;
}

const BookingGuard: React.FC<BookingGuardProps> = ({ children }) => {
  const location = useLocation();
  const bookingState = location.state?.bookingData;

  // If no booking data is present in the navigation state, redirect to search/home
  if (!bookingState) {
    return <Navigate to="/search" replace />;
  }

  return <>{children}</>;
};

export default BookingGuard;
