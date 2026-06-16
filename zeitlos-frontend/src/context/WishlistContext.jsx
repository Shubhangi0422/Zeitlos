import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import * as wishlistService from '../services/wishlistService';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [wishlist, setWishlist] = useState({ products: [] });
  const [loading, setLoading] = useState(false);

  // Sync wishlist from backend when user logs in
  useEffect(() => {
    const fetchWishlist = async () => {
      if (user) {
        setLoading(true);
        try {
          const fetchedWishlist = await wishlistService.getWishlist();
          setWishlist(fetchedWishlist);
        } catch (error) {
          console.error('Failed to load wishlist:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setWishlist({ products: [] });
      }
    };

    fetchWishlist();
  }, [user]);

  const toggleWishlist = async (productId) => {
    if (!user) {
      throw new Error('Please login to modify your wishlist.');
    }
    setLoading(true);
    try {
      const updatedWishlist = await wishlistService.toggleWishlist(productId);
      setWishlist(updatedWishlist);
      return updatedWishlist;
    } finally {
      setLoading(false);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.products.some((p) => p.id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
