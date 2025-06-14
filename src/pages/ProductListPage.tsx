
import React from 'react';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import FilterBar from '../components/FilterBar';
import ProductGrid from '../components/ProductGrid';

const ProductListPage = () => {
  const products = [
    {
      id: 1,
      images: [
        "https://placehold.co/600x800/ccc/fff?text=Img1a",
        "https://placehold.co/600x800/cce/fff?text=Img1b",
        "https://placehold.co/600x800/cec/fff?text=Img1c"
      ],
      brandName: "Nike",
      productName: "Air Max Pro Running Shoes for Men",
      mrp: 2999,
      discountedPrice: 1999
    },
    {
      id: 2,
      images: [
        "https://placehold.co/600x800/eee/fff?text=Img2a",
        "https://placehold.co/600x800/eec/fff?text=Img2b"
      ],
      brandName: "Zara",
      productName: "Oversized Linen Blend Shirt",
      mrp: 2490,
      discountedPrice: 2490
    },
    {
      id: 3,
      images: [
        "https://placehold.co/600x800/ddd/fff?text=Img3a"
      ],
      brandName: "Levi's",
      productName: "501 Original Fit Jeans with a Very Long Name to Test Truncation",
      mrp: 3599,
      discountedPrice: 2899
    },
    {
      id: 4,
      images: [
        "https://placehold.co/600x800/dcd/fff?text=Img4a",
        "https://placehold.co/600x800/cdc/fff?text=Img4b"
      ],
      brandName: "Adidas",
      productName: "Classic Stan Smith",
      mrp: 4599,
      discountedPrice: 4599
    },
    {
      id: 5,
      images: [
        "https://placehold.co/600x800/fef/fff?text=Img5a",
        "https://placehold.co/600x800/efe/fff?text=Img5b"
      ],
      brandName: "H&M",
      productName: "Cotton Blend Hoodie",
      mrp: 1999,
      discountedPrice: 1499
    },
    {
      id: 6,
      images: [
        "https://placehold.co/600x800/ded/fff?text=Img6a"
      ],
      brandName: "Uniqlo",
      productName: "Heattech Crew Neck Long Sleeve T-Shirt",
      mrp: 1290,
      discountedPrice: 990
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <NavigationBar />
      <FilterBar />
      <ProductGrid products={products} />
    </div>
  );
};

export default ProductListPage;
