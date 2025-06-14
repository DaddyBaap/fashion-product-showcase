
import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const WishlistButton = () => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <button
      onClick={toggleWishlist}
      className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
    >
      <Heart
        className={`h-5 w-5 ${
          isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
        } transition-colors`}
      />
    </button>
  );
};

export default WishlistButton;
