
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';
import { Button } from '../components/ui/button';

interface Store {
  primary_key: {
    store_id: number;
  };
  image_urls: string;
  name: string;
  address: {
    full_address: string;
    latitude: number;
    longitude: number;
    postal_code: string;
    city: string;
  };
  distance_in_meters: number;
  time_in_millis: number;
}

interface Size {
  size_id: number;
  size_name: string;
  product_variant_id: number;
  product_variant_name: string;
  product_variant_description: string;
  mrp_micros: number;
  store_with_best_price: Store;
  discounted_price_mircos: number;
  quantity: number;
}

interface Color {
  color_id: number;
  color_name: string;
  product_image_urls: string[];
  sizes: Size[];
}

interface ProductDetailAPI {
  product_id: number;
  colors: Color[];
}

interface ApiResponse {
  product_details: ProductDetailAPI;
}

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetailAPI | null>(null);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const fetchProductDetail = () => {
      setIsLoading(true);
      console.log('Loading product detail for ID:', id);

      // Simulate API delay
      setTimeout(() => {
        // Mock API response in the new format
        const mockApiResponse: ApiResponse = {
          product_details: {
            product_id: parseInt(id || '5'),
            colors: [
              {
                color_id: 4,
                color_name: "Light pink/Patterned",
                product_image_urls: [
                  "https://image.hm.com/assets/hm/7e/46/7e466e936a67477021001e0881d5562726c55dcd.jpg",
                  "https://image.hm.com/assets/hm/f9/8f/f98f6fd0854fab3905663a8bc2315445eb0407e2.jpg"
                ],
                sizes: [
                  {
                    size_id: 16,
                    size_name: "XS",
                    product_variant_id: 16,
                    product_variant_name: "Patterned shirt",
                    product_variant_description: "Shirt in a patterned weave with piping in a contrasting colour. Collar, buttons down the front, gently dropped shoulders and long, wide sleeves with a slit and button at the cuffs. Straight-cut hem with a slit at each side.",
                    mrp_micros: 2299000000,
                    store_with_best_price: {
                      primary_key: { store_id: 9 },
                      image_urls: "https://www.dlfmallofindia.com/Assets/stores/h-n-m.png",
                      name: "H&M DLF Mall of India",
                      address: {
                        full_address: "DLF Mall of India, Sector 18, Noida ",
                        latitude: 28.566450119018555,
                        longitude: 77.3218002319336,
                        postal_code: "201301",
                        city: "Noida"
                      },
                      distance_in_meters: 41939,
                      time_in_millis: 3934000
                    },
                    discounted_price_mircos: 2299000000,
                    quantity: 5000
                  },
                  {
                    size_id: 17,
                    size_name: "S",
                    product_variant_id: 17,
                    product_variant_name: "Patterned shirt",
                    product_variant_description: "Shirt in a patterned weave with piping in a contrasting colour. Collar, buttons down the front, gently dropped shoulders and long, wide sleeves with a slit and button at the cuffs. Straight-cut hem with a slit at each side.",
                    mrp_micros: 2299000000,
                    store_with_best_price: {
                      primary_key: { store_id: 9 },
                      image_urls: "https://www.dlfmallofindia.com/Assets/stores/h-n-m.png",
                      name: "H&M DLF Mall of India",
                      address: {
                        full_address: "DLF Mall of India, Sector 18, Noida ",
                        latitude: 28.566450119018555,
                        longitude: 77.3218002319336,
                        postal_code: "201301",
                        city: "Noida"
                      },
                      distance_in_meters: 41939,
                      time_in_millis: 3934000
                    },
                    discounted_price_mircos: 2299000000,
                    quantity: 3000
                  },
                  {
                    size_id: 18,
                    size_name: "M",
                    product_variant_id: 18,
                    product_variant_name: "Patterned shirt",
                    product_variant_description: "Shirt in a patterned weave with piping in a contrasting colour. Collar, buttons down the front, gently dropped shoulders and long, wide sleeves with a slit and button at the cuffs. Straight-cut hem with a slit at each side.",
                    mrp_micros: 2299000000,
                    store_with_best_price: {
                      primary_key: { store_id: 9 },
                      image_urls: "https://www.dlfmallofindia.com/Assets/stores/h-n-m.png",
                      name: "H&M DLF Mall of India",
                      address: {
                        full_address: "DLF Mall of India, Sector 18, Noida ",
                        latitude: 28.566450119018555,
                        longitude: 77.3218002319336,
                        postal_code: "201301",
                        city: "Noida"
                      },
                      distance_in_meters: 41939,
                      time_in_millis: 3934000
                    },
                    discounted_price_mircos: 2299000000,
                    quantity: 3000
                  }
                ]
              }
            ]
          }
        };

        setProduct(mockApiResponse.product_details);
        setIsLoading(false);
        console.log('Product detail loaded successfully');
      }, 800);
    };

    if (id) {
      fetchProductDetail();
    }
  }, [id]);

  const handleColorChange = (index: number) => {
    setSelectedColorIndex(index);
    setSelectedSize(''); // Reset selected size when color changes
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: getCurrentVariant()?.product_variant_name || 'Product',
        text: `Check out this H&M product`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      console.log('Product URL copied to clipboard');
    }
  };

  // Helper function to get current variant based on selected size
  const getCurrentVariant = () => {
    if (!product || !product.colors[selectedColorIndex]) return null;
    
    const currentColor = product.colors[selectedColorIndex];
    if (!selectedSize) return currentColor.sizes[0]; // Return first size if none selected
    
    return currentColor.sizes.find(size => size.size_name === selectedSize) || currentColor.sizes[0];
  };

  // Helper function to convert micros to currency
  const convertMicrosToCurrency = (micros: number) => {
    return Math.round(micros / 1000000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product || !product.colors || product.colors.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Product not found</p>
          <Button onClick={handleBack} variant="outline">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const currentColor = product.colors[selectedColorIndex];
  const currentVariant = getCurrentVariant();
  const currentImages = currentColor.product_image_urls;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b">
        <button
          onClick={handleBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-medium">Product Detail</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleShare}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Share product"
          >
            <Share size={20} />
          </button>
          <button
            onClick={toggleWishlist}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart 
              size={20} 
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'} 
            />
          </button>
        </div>
      </header>

      {/* Product Image Carousel */}
      <div className="relative">
        <ImageCarousel images={currentImages} autoPlay={true} />
        
        {/* Floating Action Buttons */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 space-y-3">
          <button
            onClick={toggleWishlist}
            className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart 
              size={20} 
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'} 
            />
          </button>
          <button
            onClick={handleShare}
            className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
            aria-label="Share product"
          >
            <Share size={20} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          H&M
        </h2>
        
        <p className="text-gray-600 text-sm mb-4">
          {currentVariant?.product_variant_name || 'Product'}
        </p>

        {currentVariant?.product_variant_description && (
          <p className="text-gray-600 text-sm mb-4">
            {currentVariant.product_variant_description}
          </p>
        )}

        {/* Color Variants */}
        {product.colors.length > 1 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Colors Available</h3>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {product.colors.map((color, index) => (
                <div
                  key={color.color_id}
                  className="text-center cursor-pointer flex-shrink-0"
                  onClick={() => handleColorChange(index)}
                >
                  <div className={`w-16 h-20 rounded-lg overflow-hidden border-2 mb-1 ${
                    selectedColorIndex === index ? 'border-black' : 'border-gray-200'
                  }`}>
                    <img
                      src={color.product_image_urls[0]}
                      alt={color.color_name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-gray-600 max-w-16 truncate">
                    {color.color_name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {currentColor.sizes && currentColor.sizes.length > 0 && (
          <div className="mb-6">
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
              {currentColor.sizes.map((size) => (
                <button
                  key={size.size_id}
                  onClick={() => handleSizeChange(size.size_name)}
                  className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-sm font-medium transition-colors flex-shrink-0 ${
                    selectedSize === size.size_name 
                      ? 'border-black bg-black text-white' 
                      : 'border-gray-300 bg-white text-gray-900 hover:border-gray-400'
                  }`}
                >
                  {size.size_name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-lg font-bold text-gray-900">
              MRP ₹{currentVariant ? convertMicrosToCurrency(currentVariant.discounted_price_mircos) : 0}
            </span>
            {currentVariant && currentVariant.discounted_price_mircos < currentVariant.mrp_micros && (
              <span className="text-sm text-gray-500 line-through">
                ₹{convertMicrosToCurrency(currentVariant.mrp_micros)}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500">(Incl. Of All Taxes)</p>
        </div>
        <Button 
          className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-base font-medium"
          size="lg"
        >
          ADD TO BAG
        </Button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
