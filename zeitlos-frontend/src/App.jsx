import React, { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import AppRoutes from './routes';

function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Monitor screen size to bypass custom cursor on touch screens
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(
        window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
      );
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Tracking mouse positions for custom cursors and spotlight gradients
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      // Update spotlight root variables
      document.documentElement.style.setProperty('--x', `${e.clientX + window.scrollX}px`);
      document.documentElement.style.setProperty('--y', `${e.clientY + window.scrollY}px`);
    };

    const handleMouseOver = (e) => {
      // Check if mouse is hovering over interactive tags
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]');
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Monitor page scrolling ratios
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            
            {/* Global Spotlight and Hover wrapper */}
            <div className={`spotlight-container ${isHovered ? 'cursor-hover-active' : ''}`}>
              
              {/* Radial Mouse Spotlight Overlay */}
              <div className="spotlight-overlay" />

              {/* Scroll Progress Bar at the top of viewport */}
              <div 
                className="fixed top-0 left-0 h-[2px] bg-zeitlos-gold z-[9999] transition-all duration-100 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />

              {/* Luxury Custom Cursor (rendered only on desktop) */}
              {!isMobile && (
                <>
                  <div
                    className="custom-cursor"
                    style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
                  />
                  <div
                    className="custom-cursor-dot"
                    style={{
                      left: `${mousePos.x}px`,
                      top: `${mousePos.y}px`,
                      position: 'fixed',
                      transform: 'translate(-50%, -50%)',
                      width: '4px',
                      height: '4px',
                      backgroundColor: '#D4AF37',
                      borderRadius: '50%',
                      pointerEvents: 'none',
                      zIndex: 9999
                    }}
                  />
                </>
              )}

              {/* Global Routes */}
              <AppRoutes />

              {/* Toast Messages */}
              <ToastContainer
                position="bottom-right"
                autoClose={3500}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                toastStyle={{
                  backgroundColor: '#111111',
                  border: '1.5px solid #D4AF37',
                  color: '#F8F7F4',
                  borderRadius: '0px',
                  fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                  fontSize: '11px',
                  fontWeight: '900',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '16px'
                }}
              />
            </div>

          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
