import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product, compact = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1, product.colors?.[0] || null);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${compact ? '' : 'h-full'}`}>
        {/* Image Container */}
        <div className={`relative overflow-hidden bg-gray-100 ${compact ? 'aspect-square' : 'aspect-[4/5]'}`}>
          <img
            src={product.images[isHovered && product.images[1] ? 1 : 0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-500 ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            } ${isHovered ? 'scale-110' : 'scale-100'}`}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && (
              <span className="badge-danger shadow-lg">
                -{discount}%
              </span>
            )}
            {product.tags.includes('new') && (
              <span className="badge bg-blue-500 text-white shadow-lg">
                New
              </span>
            )}
            {product.tags.includes('featured') && (
              <span className="badge bg-purple-500 text-white shadow-lg">
                Featured
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
          }`}>
            <button
              onClick={handleToggleWishlist}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-900 hover:text-white transition-colors duration-200 group/btn"
            >
              <Heart
                className={`w-5 h-5 ${
                  isInWishlist(product.id)
                    ? 'fill-red-500 text-red-500'
                    : 'text-gray-700 group-hover/btn:text-white'
                }`}
              />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-900 hover:text-white transition-colors duration-200 group/btn"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700 group-hover/btn:text-white" />
            </button>
          </div>

          {/* Stock Warning */}
          {product.stock < 10 && (
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-full text-center">
                Only {product.stock} left!
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className={`p-4 ${compact ? 'p-3' : 'p-5'}`}>
          {/* Category & Brand */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              {product.category}
            </span>
            {product.rating && !compact && (
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-gray-700">
                  {product.rating}
                </span>
              </div>
            )}
          </div>

          {/* Product Name */}
          <h3 className={`font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-gray-700 transition-colors ${
            compact ? 'text-sm' : 'text-lg'
          }`}>
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`font-bold text-gray-900 ${compact ? 'text-lg' : 'text-xl'}`}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Colors */}
          {!compact && product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Colors:</span>
              <div className="flex gap-1">
                {product.colors.slice(0, 4).map((color, index) => (
                  <div
                    key={index}
                    className="w-5 h-5 rounded-full border-2 border-gray-200"
                    style={{
                      backgroundColor: color.toLowerCase().includes('black')
                        ? '#000'
                        : color.toLowerCase().includes('white')
                        ? '#fff'
                        : color.toLowerCase().includes('blue')
                        ? '#3b82f6'
                        : color.toLowerCase().includes('red')
                        ? '#ef4444'
                        : color.toLowerCase().includes('green')
                        ? '#10b981'
                        : color.toLowerCase().includes('yellow')
                        ? '#fbbf24'
                        : color.toLowerCase().includes('purple')
                        ? '#8b5cf6'
                        : color.toLowerCase().includes('pink')
                        ? '#ec4899'
                        : color.toLowerCase().includes('gray') || color.toLowerCase().includes('grey')
                        ? '#6b7280'
                        : color.toLowerCase().includes('brown') || color.toLowerCase().includes('tan')
                        ? '#92400e'
                        : color.toLowerCase().includes('gold')
                        ? '#d97706'
                        : color.toLowerCase().includes('silver')
                        ? '#9ca3af'
                        : '#e5e7eb',
                    }}
                    title={color}
                  />
                ))}
                {product.colors.length > 4 && (
                  <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
