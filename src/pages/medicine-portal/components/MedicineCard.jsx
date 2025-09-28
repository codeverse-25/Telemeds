import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MedicineCard = ({ medicine, currentLanguage, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(medicine?.variants?.[0]);
  const [quantity, setQuantity] = useState(1);

  const getText = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          generic: 'जेनेरिक विकल्प',
          save: 'बचत',
          inStock: 'स्टॉक में',
          outOfStock: 'स्टॉक खत्म',
          addToCart: 'कार्ट में डालें',
          usage: 'उपयोग',
          sideEffects: 'साइड इफेक्ट्स',
          interactions: 'भोजन के साथ',
          verified: 'सत्यापित',
          prescription: 'पर्चा आवश्यक'
        };
      case 'pa':
        return {
          generic: 'ਜੈਨਰਿਕ ਵਿਕਲਪ',
          save: 'ਬਚਤ',
          inStock: 'ਸਟਾਕ ਵਿੱਚ',
          outOfStock: 'ਸਟਾਕ ਖਤਮ',
          addToCart: 'ਕਾਰਟ ਵਿੱਚ ਪਾਓ',
          usage: 'ਵਰਤੋਂ',
          sideEffects: 'ਸਾਈਡ ਇਫੈਕਟਸ',
          interactions: 'ਭੋਜਨ ਨਾਲ',
          verified: 'ਤਸਦੀਕ ਸ਼ੁਦਾ',
          prescription: 'ਨੁਸਖਾ ਲੋੜੀਂਦਾ'
        };
      default:
        return {
          generic: 'Generic Alternative',
          save: 'Save',
          inStock: 'In Stock',
          outOfStock: 'Out of Stock',
          addToCart: 'Add to Cart',
          usage: 'Usage',
          sideEffects: 'Side Effects',
          interactions: 'Food Interactions',
          verified: 'Verified',
          prescription: 'Prescription Required'
        };
    }
  };

  const text = getText();

  const handleAddToCart = () => {
    onAddToCart({
      ...medicine,
      selectedVariant,
      quantity
    });
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity(prev => prev > 1 ? prev - 1 : 1);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-cultural hover-lift">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Medicine Image */}
        <div className="lg:w-1/3">
          <div className="relative">
            <Image
              src={medicine?.image}
              alt={medicine?.name}
              className="w-full h-48 object-cover rounded-lg"
            />
            {medicine?.isVerified && (
              <div className="absolute top-2 right-2 bg-success text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <Icon name="Shield" size={12} />
                {text?.verified}
              </div>
            )}
          </div>
        </div>

        {/* Medicine Details */}
        <div className="lg:w-2/3">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-1">{medicine?.name}</h3>
              <p className="text-text-secondary text-sm">{medicine?.manufacturer}</p>
              {medicine?.isGeneric && (
                <span className="inline-flex items-center gap-1 bg-accent/10 text-accent px-2 py-1 rounded-full text-xs font-medium mt-2">
                  <Icon name="Star" size={12} />
                  {text?.generic}
                </span>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl font-bold text-primary">₹{selectedVariant?.price}</span>
                {selectedVariant?.originalPrice && (
                  <span className="text-sm text-text-secondary line-through">₹{selectedVariant?.originalPrice}</span>
                )}
              </div>
              {selectedVariant?.originalPrice && (
                <span className="text-xs text-success font-medium">
                  {text?.save} ₹{selectedVariant?.originalPrice - selectedVariant?.price}
                </span>
              )}
            </div>
          </div>

          {/* Variants */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {medicine?.variants?.map((variant, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedVariant(variant)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-normal ${
                    selectedVariant?.id === variant?.id
                      ? 'bg-primary text-white' :'bg-muted text-text-primary hover:bg-primary/10'
                  }`}
                >
                  {variant?.strength} - {variant?.count} {variant?.unit}
                </button>
              ))}
            </div>
          </div>

          {/* Stock Status */}
          <div className="flex items-center gap-2 mb-4">
            <Icon 
              name={selectedVariant?.inStock ? "CheckCircle" : "XCircle"} 
              size={16} 
              color={selectedVariant?.inStock ? "var(--color-success)" : "var(--color-error)"} 
            />
            <span className={`text-sm font-medium ${
              selectedVariant?.inStock ? 'text-success' : 'text-error'
            }`}>
              {selectedVariant?.inStock ? text?.inStock : text?.outOfStock}
            </span>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={decreaseQuantity}
                className="p-2 hover:bg-muted transition-colors"
              >
                <Icon name="Minus" size={16} />
              </button>
              <span className="px-4 py-2 font-medium">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="p-2 hover:bg-muted transition-colors"
              >
                <Icon name="Plus" size={16} />
              </button>
            </div>

            <Button
              variant="primary"
              iconName="ShoppingCart"
              iconPosition="left"
              onClick={handleAddToCart}
              disabled={!selectedVariant?.inStock}
              className="flex-1"
            >
              {text?.addToCart}
            </Button>
          </div>

          {/* Medicine Information */}
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-text-primary mb-1">{text?.usage}</h4>
              <p className="text-sm text-text-secondary">{medicine?.usage}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-text-primary mb-1">{text?.sideEffects}</h4>
              <p className="text-sm text-text-secondary">{medicine?.sideEffects}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-text-primary mb-1">{text?.interactions}</h4>
              <p className="text-sm text-text-secondary">{medicine?.foodInteractions}</p>
            </div>
          </div>

          {/* Prescription Required */}
          {medicine?.prescriptionRequired && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Icon name="AlertTriangle" size={16} color="var(--color-warning)" />
                <span className="text-sm font-medium text-warning">{text?.prescription}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineCard;