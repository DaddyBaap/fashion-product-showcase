import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';
import { Button } from '../components/ui/button';

interface ColorVariant {
  color: string;
  colorName: string;
  images: string[]; // Changed to support multiple images per variant
}

interface ProductDetail {
  id: number;
  images: string[];
  colorVariants: ColorVariant[];
  brandName: string;
  productName: string;
  description: string;
  styleNumber: string;
  mrp: number;
  discountedPrice?: number;
  specifications?: string[];
  sizeChart?: string[];
  careInstructions?: string[];
}

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetail | null>(null);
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
        // Mock product detail data with multiple images per color variant
        const mockProduct: ProductDetail = {
          id: parseInt(id || '1'),
          images: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800'
          ],
          colorVariants: [
            { 
              color: 'Black', 
              colorName: 'Black', 
              images: [
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
                'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800'
              ]
            },
            { 
              color: 'Blush Pink', 
              colorName: 'Blush Pink', 
              images: [
                'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
                'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800'
              ]
            },
            { 
              color: 'Jester Red', 
              colorName: 'Jester Red', 
              images: [
                'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
                'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',
                'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800'
              ]
            },
            { 
              color: 'Nile Blue', 
              colorName: 'Nile Blue', 
              images: [
                'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
                'https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=800',
                'https://images.unsplash.com/photo-1583743814966-8936f37f4ec2?w=800'
              ]
            },
            { 
              color: 'Ruby', 
              colorName: 'Ruby', 
              images: [
                'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',
                'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
                'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800'
              ]
            }
          ],
          brandName: 'Nike',
          productName: 'Super Combed Cotton Elastane Stretch Regular Fit Solid V Neck Half Sleeve T-Shirt',
          description: 'Premium quality cotton blend t-shirt with elastane stretch for ultimate comfort and fit.',
          styleNumber: '1359',
          mrp: 579,
          discountedPrice: 399,
          specifications: [
            'Material: 95% Cotton, 5% Elastane',
            'Fit: Regular',
            'Neck: V-Neck',
            'Sleeve: Half Sleeve',
            'Pattern: Solid'
          ],
          sizeChart: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
          careInstructions: [
            'Machine wash cold',
            'Do not bleach',
            'Tumble dry low',
            'Iron on low heat'
          ]
        };

        setProduct(mockProduct);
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
        title: product?.productName,
        text: `Check out this ${product?.brandName} product`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      console.log('Product URL copied to clipboard');
    }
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

  if (!product) {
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

  // Use images from selected color variant, fallback to product images
  const currentImages = product.colorVariants.length > 0 
    ? product.colorVariants[selectedColorIndex].images
    : product.images;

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

      {/* Product Image Carousel with auto-scroll enabled */}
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
          {product.brandName}
        </h2>
        
        <p className="text-gray-600 text-sm mb-4">
          {product.productName}
        </p>

        {product.description && (
          <p className="text-gray-600 text-sm mb-4">
            {product.description}
          </p>
        )}

        {/* Color Variants */}
        {product.colorVariants.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Colors Available</h3>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {product.colorVariants.map((variant, index) => (
                <div
                  key={index}
                  className="text-center cursor-pointer flex-shrink-0"
                  onClick={() => handleColorChange(index)}
                >
                  <div className={`w-16 h-20 rounded-lg overflow-hidden border-2 mb-1 ${
                    selectedColorIndex === index ? 'border-black' : 'border-gray-200'
                  }`}>
                    <img
                      src={variant.images[0]}
                      alt={variant.colorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-gray-600 max-w-16 truncate">
                    {variant.colorName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {product.sizeChart && product.sizeChart.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide">
              {product.sizeChart.map((size, index) => (
                <button
                  key={index}
                  onClick={() => handleSizeChange(size)}
                  className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center text-sm font-medium transition-colors flex-shrink-0 ${
                    selectedSize === size 
                      ? 'border-black bg-black text-white' 
                      : 'border-gray-300 bg-white text-gray-900 hover:border-gray-400'
                  }`}
                >
                  {size}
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
              MRP ₹{product.discountedPrice || product.mrp}
            </span>
            {product.discountedPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{product.mrp}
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
