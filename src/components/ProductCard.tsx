'use client';

import { useState } from 'react';
import { Eye, Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="card group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay */}
        <div className={`absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex space-x-2">
            <button className="bg-white p-2 rounded-full hover:bg-primary-50 transition-colors">
              <Eye className="w-4 h-4 text-gray-700" />
            </button>
            <button className="bg-primary-600 p-2 rounded-full hover:bg-primary-700 transition-colors">
              <ShoppingCart className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{product.description}</p>
        </div>

        {/* Features */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Fitur Utama:</h4>
          <ul className="space-y-1">
            {product.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-xs text-gray-600 flex items-start">
                <span className="text-primary-600 mr-1">•</span>
                {feature}
              </li>
            ))}
            {product.features.length > 3 && (
              <li className="text-xs text-primary-600">
                +{product.features.length - 3} fitur lainnya
              </li>
            )}
          </ul>
        </div>

        {/* Specifications */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-900">Spesifikasi:</h4>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
              <div key={key} className="text-xs">
                <span className="text-gray-600">{key}:</span>
                <span className="text-gray-900 font-medium ml-1">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">(4.8)</span>
        </div>

        {/* CTA */}
        <div className="pt-2">
          <button className="w-full btn-primary text-sm">
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}
