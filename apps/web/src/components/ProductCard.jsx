
import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const ProductCard = ({ product, index = 0 }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'fill-secondary text-secondary'
            : 'text-muted-foreground/30'
        }`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="flex-1 p-6">
          <h3 className="text-lg font-semibold mb-2 leading-snug" style={{ textWrap: 'balance' }}>
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-0.5">{renderStars(product.rating)}</div>
            <span className="text-sm text-muted-foreground" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {product.rating.toFixed(1)}
            </span>
          </div>
          <p className="text-2xl font-bold text-primary mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {product.price}
          </p>
          {product.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          )}
        </CardContent>
        <CardFooter className="p-6 pt-0 mt-auto">
          <Button
            className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-all duration-200 active:scale-[0.98]"
            asChild
          >
            <a href={product.amazonLink} target="_blank" rel="noopener noreferrer">
              Ver na Amazon
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
