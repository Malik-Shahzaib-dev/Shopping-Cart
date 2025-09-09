// DetailsPage.js
import { useLocation, useNavigate } from "react-router-dom";
import { Heart, Share2, Plus, Minus ,ShoppingCart} from 'lucide-react';
import { useState } from "react";
// import Header from "../components/Header";



function DetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item;

  if (!item) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl">No item data found.</h2>
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 underline"
        >
          Go Back
        </button>
      </div>
    );
  }
        // {over}
        const [selectedColor, setSelectedColor] = useState('Navy');
  const [selectedSize, setSelectedSize] = useState('XSmall');
  const [quantity, setQuantity] = useState(1);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [wishlist, setWishlist] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const colors = [
    { name: 'Navy', value: 'Navy', hex: '#00008B' },
    { name: 'Black', value: 'Black', hex: '#000000' },
    { name: 'Maroon', value: 'Maroon', hex: '#8B0000' },
    { name: 'Royal Blue', value: 'Royal Blue', hex: '#4169E1' },
    { name: 'Grey', value: 'Grey', hex: '#808080' }
  ];

  const sizes = ['XSmall', 'Small', 'Medium', 'Large', 'XLarge', '2XLarge'];

  const images = item.images ||[
    item.img, 
    './f2.jpg',
    './f3.jpg',
    './f4.jpg',
    
  ];

  const item2 = {
    name: "Premium Cotton T-Shirt",
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.7,
    reviews: 892,
    images: [
      "https://placehold.co/400x400/00008B/ffffff?text=T-Shirt+Navy",
      "https://placehold.co/400x400/000000/ffffff?text=T-Shirt+Black",
      "https://placehold.co/400x400/8B0000/ffffff?text=T-Shirt+Maroon",
      "https://placehold.co/400x400/4169E1/ffffff?text=T-Shirt+Blue"
    ],
    description: "Premium quality cotton t-shirt with comfortable fit and durable construction. Perfect for everyday wear.",
    features: [
      "100% Premium Cotton",
      "Machine Washable",
      "Comfortable Fit",
      "Durable Construction",
      "Multiple Colors Available"
    ]
  };
  const addToCart = () => {
    const newItem = {
      id: Date.now(),
      productId: item2.id,
      name: item2.name,
      price: item2.price,
      quantity: quantity,
      color: selectedColor,
      size: selectedSize,
      image: images[mainImageIndex]
    };
    
    setCartItems([...cartItems, newItem]);
    setShowCart(true);
  };
  const removeFromCart = (itemId) => {
    setCartItems(cartItems.filter(item2 => item2.id !== itemId));
  };
const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(cartItems.map(item2=> 
      item2.id === itemId ? { ...item2, quantity: newQuantity } : item2
    ));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item2) => total + (item2.price * item2.quantity), 0);
  };



  const handleQuantityChange = (direction) => {
    if (direction === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (direction === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const toggleWishlist = () => {
    setWishlist(!wishlist);
  };



  // Handle mouse move to set zoom origin
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100; // X percentage
    const y = ((e.clientY - top) / height) * 100; // Y percentage

    e.target.style.transformOrigin = `${x}% ${y}%`;
    e.target.style.scale = "1.5"; // Zoom level
  };

  const handleMouseLeave = (e) => { 
    e.target.style.scale = "1"; // Reset zoom
  };

  if (showCart) {
    return (
      <div className=" min-h-screen w-[1400px]  bg-gray-50">
        {/* Cart Header */}
         
        <div className="bg-white shadow-sm border-b ">
          <div className="w-full  px-4 sm:px-6 lg:px-8">
            <div className="w-full flex items-center justify-between h-18">
              <button 
                onClick={() => setShowCart(false)}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Product
              </button>
              <h1 className="text-xl font-semibold text-gray-900">Shopping Cart</h1>
              <div className="w-24">
                
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border">
                {cartItems.length === 0 ? (
                  <div className="p-12 text-center">
                    <ShoppingCart className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Your cart is empty</h3>
                    <p className="mt-1 text-sm text-gray-500">Start adding some items to your cart</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {cartItems.map((item) => (
                      <div key={item.id} className="p-6 flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                          <p className="text-gray-500">Color: {item.color} | Size: {item.size} | Quantity:{item.quantity}</p>
                          <p className="text-gray-500">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-800 text-sm mt-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
                
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-8">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <button 
                  disabled={cartItems.length === 0}
                  className={`w-full mt-6 py-3 px-4 rounded-md font-medium transition-colors ${
                    cartItems.length === 0 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  Checkout
                </button>
              </div>
            </div> 
          </div>
        </div>
      </div>
    );
  }


  return (
    <>
     {/* <Header /> */}
    <div className="w-full min-h-screen  ">
      <div className=" max-w-2xl ">
        {/* Back Button */}
        

        {/* Product Card */}
         <div className="min-w-[1200px] bg-gray-50 ">
      <button
          onClick={() => navigate(-1)}
          className="mt-16 text-black hover:underline font-bold flex items-center gap-1  bg-gray-500 border-white p-2 rounded"
        >
          ← <span>Back</span>
        </button>   

        

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image Gallery */}
          <div className="relative">
            <div className="aspect-square w-full overflow-hidden rounded-lg shadow-lg bg-white">
              <img 
                src={images[mainImageIndex]} 
                alt={`Official Oxford University 'Harvard Style' Sweatshirt - ${mainImageIndex + 1}`}
                className="w-full h-full object-cover"
                style={{
                scale: "1",
                cursor: "zoom-in",
              }}
                onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              />
            </div>
            
            {/* Thumbnails */}
            <div className="flex mt-4 space-x-2 overflow-x-auto pb-2">  
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setMainImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-md border-2 transition-all duration-200 ${
                    mainImageIndex === index 
                      ? 'border-blue-500 ring-2 ring-blue-200' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <img 
                  key={index}
                    src={image} 
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover rounded-md "
                    
                
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Price and Title */}
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-2">£23.00</div>
              <h1 className="text-xl font-bold text-gray-900 mb-2">
                Official Oxford University 'Harvard Style' Sweatshirt
              </h1>
              <p className="text-sm text-gray-600 uppercase tracking-wide">Oxford University</p>
            </div>  

            {/* Ratings */}
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => 
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.12a1 1 0 00-.363 1.118l1.519 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.12a1 1 0 00-1.175 0l-3.976 2.12c-.783.57-1.838-.197-1.538-1.118l1.519-4.674a1 1 0 00-.363-1.118l-3.976-2.12c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-600">(1 review)</span>
              <button className="text-sm text-gray-600 hover:text-gray-800 transition-colors">Write a Review</button>
            </div>

            {/* Color Selection */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-black">Colour: <span className="text-red-500">*</span></label>
              
              <div className="relative">
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  {colors.map(color => (
                    <option key={color.value} value={color.value}>{color.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="flex space-x-2">
                {colors.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-10 h-10 rounded-md border-2 transition-all duration-200 ${
                      selectedColor === color.value 
                        ? 'border-gray-900 scale-110' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name} color`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Size: <span className="text-red-500">*</span></label>
              <div className="flex flex-wrap gap-2">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      selectedSize === size
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Quantity:</label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  readOnly
                  className="w-12 text-center border border-gray-300 rounded-md px-3 py-2"
                />
                <button
                  onClick={() => handleQuantityChange('increase')}
                  className="w-10 h-10 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex space-x-4">
                <button className="flex-1 bg-black text-white font-semibold py-3 px-8 rounded-md hover:bg-gray-800 transition-colors"  onClick={addToCart}>
                  ADD TO CART
                </button>
                <button className="flex-1 bg-black text-white font-semibold py-3 px-8 rounded-md hover:bg-gray-800 transition-colors">
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Wishlist and Share Icons */}
            <div className="flex items-center space-x-4 pt-4">
              <button 
                onClick={toggleWishlist}
                className={`transition-colors ${wishlist ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
              >
                <Heart className={`w-6 h-6 ${wishlist ? 'fill-current' : ''}`} />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
      </div>
    </div>
    </>
   
  );
}

export default DetailsPage;