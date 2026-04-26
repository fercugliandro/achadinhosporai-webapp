
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import productData from '@/data/products.json';

const ReviewsPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'eletronicos';
  const [activeTab, setActiveTab] = useState(initialCategory);

  const { products, categories } = productData;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
          i < Math.floor(rating) ? 'text-secondary' : 'text-muted-foreground/30'
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <>
      <Helmet>
        <title>Reviews de produtos - Achadinhos por Aí</title>
        <meta name="description" content="Análises detalhadas de produtos com prós, contras e especificações completas. Encontre o produto perfeito para você." />
      </Helmet>

      <Header />

      <main className="py-12 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
              Reviews completos de produtos
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Análises detalhadas com prós, contras e especificações para ajudar na sua decisão
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex flex-wrap lg:grid w-full grid-cols-4 mb-8 h-auto">
              {categories.map((cat) => (
                <TabsTrigger key={cat.slug} value={cat.slug} className="flex-1 min-w-[120px] py-3">
                  {cat.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(products).map(([category, items]) => (
              <TabsContent key={category} value={category} className="space-y-8">
                {items.map((product, index) => (
                  <Card key={index} className="overflow-hidden shadow-lg rounded-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                      <div className="md:col-span-1">
                        <div className="aspect-square overflow-hidden rounded-xl bg-muted mb-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">{renderStars(product.rating)}</div>
                          <span className="text-sm font-medium" style={{ fontVariantNumeric: 'tabular-nums' }}>
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-3xl font-bold text-primary mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {product.price}
                        </p>
                        <Button
                          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-all duration-200 active:scale-[0.98]"
                          asChild
                        >
                          <a href={product.amazonLink} target="_blank" rel="noopener noreferrer">
                            Ver na Amazon
                          </a>
                        </Button>
                      </div>

                      <div className="md:col-span-2 space-y-6">
                        <div>
                          <h2 className="text-2xl font-semibold mb-4" style={{ textWrap: 'balance' }}>
                            {product.name}
                          </h2>
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide">Especificações</h3>
                          <div className="flex flex-wrap gap-2">
                            {product.specs.map((spec, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Separator />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-sm font-semibold mb-3 text-green-600 uppercase tracking-wide">
                              Prós
                            </h3>
                            <ul className="space-y-2">
                              {product.pros.map((pro, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span>{pro}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-sm font-semibold mb-3 text-destructive uppercase tracking-wide">
                              Contras
                            </h3>
                            <ul className="space-y-2">
                              {product.cons.map((con, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                  <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                                  <span>{con}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ReviewsPage;
