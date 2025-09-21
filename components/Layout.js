import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from './Navbar';
import LoadingSpinner from './LoadingSpinner';

const Layout = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const authData = localStorage.getItem('authData');
      const isLoggedIn = !!authData;
      
      setIsAuthenticated(isLoggedIn);
      setIsLoading(false);

      // Redirect to login if not authenticated (except for login page)
      if (!isLoggedIn && router.pathname !== '/login') {
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated && router.pathname !== '/login') {
    return <LoadingSpinner />; // Show loading while redirecting
  }

  return (
    <>
      <Navbar />
      <main className="min-vh-100 bg-light">
        {children}
      </main>
    </>
  );
};

export default Layout;