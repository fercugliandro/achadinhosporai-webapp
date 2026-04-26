
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const CategoryCard = ({ category, index = 0 }) => {
  const Icon = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/reviews?category=${category.slug}`}>
        <Card className="h-full bg-muted hover:bg-muted/80 transition-all duration-300 hover:shadow-lg rounded-xl cursor-pointer group">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="mb-4 p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ textWrap: 'balance' }}>
              {category.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {category.description}
            </p>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
