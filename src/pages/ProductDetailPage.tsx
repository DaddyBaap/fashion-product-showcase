
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';
import { Button } from '../components/ui/button';
import { useToast } from '@/hooks/use-toast';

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

interface ProductVariant {
  product_variant_id: number;
  name: string;
  description: string;
  image_url: string;
  color_id: number;
  color_name: string;
  size_id: number;
  size_name: string;
  mrp_micros: number;
}

interface MinDiscountedPriceProductVariant {
  product_variant: ProductVariant;
  store_with_best_price: Store;
  discounted_price_micros: number;
}

interface Product {
  primary_key: {
    product_id: number;
  };
  brand_id: number;
  brand_name: string;
  min_discounted_price_product_variant: MinDiscountedPriceProductVariant;
}

interface ApiResponse {
  products: Product[];
}

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const fetchProductDetail = () => {
      setIsLoading(true);
      console.log('Loading product detail for ID:', id);

      // TODO: Replace this mock data with actual API call
      // Example: const response = await fetch(`/api/products/${id}`);
      // const data = await response.json();
      
      // Simulate API delay
      setTimeout(() => {
        // Mock API response based on your provided format
        const mockApiResponse: ApiResponse = {
          products: [
            {
              primary_key: { product_id: 5 },
              brand_id: 2,
              brand_name: "H&M",
              min_discounted_price_product_variant: {
                product_variant: {
                  product_variant_id: 18,
                  name: "Patterned shirt",
                  description: "Shirt in a patterned weave with piping in a contrasting colour. Collar, buttons down the front, gently dropped shoulders and long, wide sleeves with a slit and button at the cuffs. Straight-cut hem with a slit at each side.",
                  image_url: "https://image.hm.com/assets/hm/7e/46/7e466e936a67477021001e0881d5562726c55dcd.jpg",
                  color_id: 4,
                  color_name: "Light pink/Patterned",
                  size_id: 18,
                  size_name: "M",
                  mrp_micros: 2299000000
                },
                store_with_best_price: {
                  primary_key: { store_id: 9 },
                  image_urls: "https://www.dlfmallofindia.com/Assets/stores/h-n-m.png",
                  name: "H&M DLF Mall of India",
                  address: {
                    full_address: "DLF Mall of India, Sector 18, Noida",
                    latitude: 28.566450119018555,
                    longitude: 77.3218002319336,
                    postal_code: "201301",
                    city: "Noida"
                  },
                  distance_in_meters: 41939,
                  time_in_millis: 3934000
                },
                discounted_price_micros: 2299000000
              }
            },
            {
              primary_key: { product_id: 8 },
              brand_id: 2,
              brand_name: "H&M",
              min_discounted_price_product_variant: {
                product_variant: {
                  product_variant_id: 1485,
                  name: "Ribbed T-shirt",
                  description: "Short, fitted T-shirt in ribbed, printed cotton jersey with flatlock seams for added comfort.",
                  image_url: "https://image.hm.com/assets/hm/57/da/57dadd51976ff955b9e41d7f54b67b3126c93afb.jpg",
                  color_id: 297,
                  color_name: "White/Cannes",
                  size_id: 43,
                  size_name: "L",
                  mrp_micros: 599000000
                },
                store_with_best_price: {
                  primary_key: { store_id: 3 },
                  image_urls: "https://alfred.com.au/wp-content/uploads/2021/07/HMConsciousCollectionLaunch_101019-YMund-346_LR-copy.jpg",
                  name: "H&M HUDA Metro station",
                  address: {
                    full_address: "HUDA Metro station Sector 29, Gurugram",
                    latitude: 28.459341049194336,
                    longitude: 77.0727767944336,
                    postal_code: "120007",
                    city: "Gurgaon"
                  },
                  distance_in_meters: 4682,
                  time_in_millis: 996000
                },
                discounted_price_micros: 599000000
              }
            },
            {
              primary_key: { product_id: 36 },
              brand_id: 2,
              brand_name: "H&M",
              min_discounted_price_product_variant: {
                product_variant: {
                  product_variant_id: 16262,
                  name: "Lace-trimmed ribbed T-shirt",
                  description: "Short, fitted T-shirt in narrow-ribbed viscose jersey with a narrow trim around the neckline and a delicate lace trim at the cuffs.",
                  image_url: "https://image.hm.com/assets/hm/9e/47/9e47fc761f10ba426b6af2df4866b73126e10f83.jpg",
                  color_id: 3242,
                  color_name: "Black",
                  size_id: 166,
                  size_name: "S",
                  mrp_micros: 799000000
                },
                store_with_best_price: {
                  primary_key: { store_id: 7 },
                  image_urls: "https://lh3.googleusercontent.com/JKPieJTXhsjXTR2Bf7tIN0gfCY0uq4T9fAd2QnmrScTbpqcXSLYBAlS73loQDRF52FZ8kqlhfm-BdmYDPgeWH0R9j_ha=w1200-rw",
                  name: "H&M H&M, Select Citywalk Mall",
                  address: {
                    full_address: "District Centre, Saket",
                    latitude: 28.52808380126953,
                    longitude: 77.2182388305664,
                    postal_code: "110017",
                    city: "New Delhi"
                  },
                  distance_in_meters: 27587,
                  time_in_millis: 3159000
                },
                discounted_price_micros: 799000000
              }
            }
          ]
        };

        // TODO: Replace this with actual data processing from API
        // Find the product matching the requested ID
        const foundProduct = mockApiResponse.products.find(
          p => p.primary_key.product_id.toString() === id
        );

        if (foundProduct) {
          setProduct(foundProduct);
          console.log('Product detail loaded successfully:', foundProduct);
        } else {
          console.log('Product not found for ID:', id);
          setProduct(null);
        }
        
        setIsLoading(false);
      }, 800);
    };

    if (id) {
      fetchProductDetail();
    }
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Add API call to update wishlist status
    // Example: await updateWishlist(product.primary_key.product_id, !isWishlisted);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.min_discounted_price_product_variant.product_variant.name,
        text: `Check out this ${product?.brand_name} product`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Product link copied to clipboard",
      });
    }
  };

  const handleAddToBag = () => {
    if (!product) return;

    // TODO: Add API call to add product to bag
    // Example: await addToBag({
    //   productId: product.primary_key.product_id,
    //   variantId: product.min_discounted_price_product_variant.product_variant.product_variant_id,
    //   storeId: product.min_discounted_price_product_variant.store_with_best_price.primary_key.store_id
    // });

    toast({
      title: "Added to Bag",
      description: `${product.min_discounted_price_product_variant.product_variant.name} added to your bag`,
    });
    
    console.log('Adding to bag:', {
      productId: product.primary_key.product_id,
      variantId: product.min_discounted_price_product_variant.product_variant.product_variant_id,
      storeId: product.min_discounted_price_product_variant.store_with_best_price.primary_key.store_id
    });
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

  const variant = product.min_discounted_price_product_variant.product_variant;
  const store = product.min_discounted_price_product_variant.store_with_best_price;
  
  // Convert micros to regular price (divide by 1,000,000)
  const mrp = variant.mrp_micros / 1000000;
  const discountedPrice = product.min_discounted_price_product_variant.discounted_price_micros / 1000000;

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

      {/* Product Image */}
      <div className="relative">
        <ImageCarousel images={[variant.image_url]} autoPlay={false} />
        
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
          {product.brand_name}
        </h2>
        
        <p className="text-gray-600 text-sm mb-4">
          {variant.name}
        </p>

        {variant.description && (
          <div 
            className="text-gray-600 text-sm mb-4"
            dangerouslySetInnerHTML={{ __html: variant.description }}
          />
        )}

        {/* Color Information */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg overflow-hidden border-2 border-black">
              <img
                src={variant.image_url}
                alt={variant.color_name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm text-gray-700">{variant.color_name}</span>
          </div>
        </div>

        {/* Size Information */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
          <div className="w-12 h-12 rounded-lg border-2 border-black bg-black text-white flex items-center justify-center text-sm font-medium">
            {variant.size_name}
          </div>
        </div>

        {/* Store Information */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Available at</h3>
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <img
              src={store.image_urls}
              alt={store.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{store.name}</p>
              <p className="text-xs text-gray-600">{store.address.full_address}</p>
              <p className="text-xs text-gray-500">
                {(store.distance_in_meters / 1000).toFixed(1)} km away
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-lg font-bold text-gray-900">
              ₹{discountedPrice.toLocaleString()}
            </span>
            {discountedPrice < mrp && (
              <span className="text-sm text-gray-500 line-through">
                ₹{mrp.toLocaleString()}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500">(Incl. Of All Taxes)</p>
        </div>
        <Button 
          onClick={handleAddToBag}
          className="px-8 py-3 text-base font-medium bg-black text-white hover:bg-gray-800 hover:scale-105 transition-all duration-200"
          size="lg"
        >
          ADD TO BAG
        </Button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
