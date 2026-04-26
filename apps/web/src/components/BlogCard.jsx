
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const BlogCard = ({ article, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl group">
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="flex-1 p-6">
          <div className="flex items-center gap-3 mb-3">
            <Badge variant="secondary" className="text-xs">
              {article.category}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{article.date}</span>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-3 leading-snug group-hover:text-primary transition-colors duration-200" style={{ textWrap: 'balance' }}>
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>
        </CardContent>
        <CardFooter className="p-6 pt-0 mt-auto">
          <Link
            to={`/blog/${article.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline transition-all duration-200 group/link"
          >
            Ler mais
            <ArrowRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-200" />
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default BlogCard;
