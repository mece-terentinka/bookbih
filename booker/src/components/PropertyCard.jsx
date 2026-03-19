import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Bed, Bath, Heart } from 'lucide-react';
import { useState } from 'react';

const amenityIcons = {
  'Pool': '🏊',
  'Sea View': '🌊',
  'Parking': '🚗',
  'WiFi': '📶',
  'AC': '❄️',
  'BBQ': '🔥',
  'Terrace': '🪴',
  'Fireplace': '🔥',
  'Hot Tub': '🛁',
  'Sauna': '🧖',
  'Mountain View': '⛰️',
  'Ski-in/Ski-out': '⛷️',
  'Breakfast Included': '🍳',
};

export default function PropertyCard({ property, featured = false }) {
  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);

  const fallback = `https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80`;

  return (
    <div className={`card overflow-hidden group ${featured ? 'ring-2 ring-brand-200' : ''}`}>
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={imgError ? fallback : property.images[0]}
          alt={property.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {featured && (
            <span className="badge bg-accent-500 text-white text-xs">⭐ Featured</span>
          )}
          <span className="badge bg-white/90 text-gray-700">{property.type}</span>
        </div>
        {/* Save button */}
        <button
          onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow transition-all duration-200 hover:scale-110"
        >
          <Heart className={`w-4 h-4 transition-colors ${saved ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
        </button>
        {/* Price */}
        <div className="absolute bottom-3 right-3 bg-white/95 rounded-lg px-2.5 py-1 shadow">
          <span className="font-bold text-gray-900 text-sm">${property.pricePerNight}</span>
          <span className="text-gray-500 text-xs">/night</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-1">{property.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-gray-800">{property.rating}</span>
            <span className="text-xs text-gray-400">({property.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span>{property.location}</span>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{property.guests} guests</span>
          <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{property.beds} beds</span>
          <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{property.baths} baths</span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.amenities.slice(0, 4).map((a) => (
            <span key={a} className="text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded-full border border-gray-100">
              {amenityIcons[a] && <span className="mr-1">{amenityIcons[a]}</span>}{a}
            </span>
          ))}
          {property.amenities.length > 4 && (
            <span className="text-xs text-brand-500 px-2 py-0.5">+{property.amenities.length - 4} more</span>
          )}
        </div>

        <Link
          to={`/properties/${property.id}`}
          className="block w-full btn-primary text-center text-sm py-2.5"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
