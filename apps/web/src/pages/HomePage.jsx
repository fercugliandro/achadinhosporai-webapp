
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Smartphone, Gamepad2, Laptop, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CategoryCard from '@/components/CategoryCard.jsx';
import ProductCard from '@/components/ProductCard.jsx';
import productData from '@/data/products.json';

const HomePage = () => {
  const { categories, products } = productData;

  // Obter todos os produtos marcados como destaque
  const featuredProducts = Object.values(products)
    .flat()
    .filter(product => product.featured);

  // Helper para renderizar o ícone correto
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName] || Smartphone;
    return Icon;
  };

  const categoriesWithIcons = categories.map(cat => ({
    ...cat,
    icon: getIcon(cat.icon)
  }));

  return (
    <>
      <Helmet>
        <title>Achadinhos por Aí - Reviews e comparações de produtos</title>
        <meta name="description" content="Encontre os melhores produtos com reviews honestos e comparações detalhadas. Eletrônicos, tecnologia e muito mais." />
      </Helmet>

      <Header />

      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1565321158988-eaa80c9b7458"
              alt="Produtos variados em fundo moderno"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          </div>

          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Descubra os melhores produtos com{' '}
                <span className="text-primary">reviews honestos</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Comparações detalhadas, análises completas e recomendações confiáveis para suas compras online
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 transition-all duration-200 active:scale-[0.98]"
                asChild
              >
                <Link to="/reviews">
                  Explorar produtos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Explore por categoria
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Encontre exatamente o que você procura navegando pelas nossas categorias
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {categoriesWithIcons.map((category, index) => (
                <CategoryCard key={category.slug} category={category} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Produtos em destaque
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Selecionamos os melhores produtos de cada categoria para você
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <ProductCard key={index} product={product} index={index} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                size="lg"
                className="transition-all duration-200 active:scale-[0.98]"
                asChild
              >
                <Link to="/reviews">
                  Ver todos os produtos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default HomePage;
