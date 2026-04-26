
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BlogCard from '@/components/BlogCard.jsx';

const BlogPage = () => {
  const articles = [
    {
      title: 'Como escolher o fone de ouvido perfeito para você',
      excerpt: 'Descubra os principais fatores a considerar ao comprar um fone de ouvido, desde qualidade de som até conforto e durabilidade.',
      category: 'Guias de Compra',
      date: '15/04/2026',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
      slug: 'como-escolher-fone-de-ouvido'
    },
    {
      title: '5 smartwatches que valem a pena em 2026',
      excerpt: 'Conheça os melhores smartwatches do mercado com excelente custo-benefício e recursos avançados de saúde e fitness.',
      category: 'Top Listas',
      date: '12/04/2026',
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=600&fit=crop',
      slug: 'melhores-smartwatches-2026'
    },
    {
      title: 'Tablets para estudar: qual escolher?',
      excerpt: 'Análise completa dos melhores tablets para estudantes, considerando desempenho, bateria e compatibilidade com apps educacionais.',
      category: 'Educação',
      date: '08/04/2026',
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&h=600&fit=crop',
      slug: 'tablets-para-estudar'
    },
    {
      title: 'Monte seu home gym com até R$ 1.000',
      excerpt: 'Equipamentos essenciais para criar uma academia em casa sem gastar muito. Dicas práticas e produtos recomendados.',
      category: 'Fitness',
      date: '05/04/2026',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
      slug: 'home-gym-barato'
    },
    {
      title: 'LEGO vs blocos genéricos: vale a pena pagar mais?',
      excerpt: 'Comparação detalhada entre LEGO original e alternativas mais baratas. Qualidade, durabilidade e compatibilidade analisadas.',
      category: 'Brinquedos',
      date: '01/04/2026',
      image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&h=600&fit=crop',
      slug: 'lego-vs-genericos'
    },
    {
      title: 'Teclados mecânicos: guia completo para iniciantes',
      excerpt: 'Entenda os diferentes tipos de switches, layouts e recursos para escolher seu primeiro teclado mecânico.',
      category: 'Tecnologia',
      date: '28/03/2026',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop',
      slug: 'guia-teclados-mecanicos'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Blog - Achadinhos por Aí</title>
        <meta name="description" content="Dicas, guias de compra e análises sobre tecnologia, fitness, brinquedos e muito mais. Fique por dentro das novidades." />
      </Helmet>

      <Header />

      <main className="py-12 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
              Blog e dicas
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Guias de compra, análises e dicas para aproveitar ao máximo seus produtos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <BlogCard key={article.slug} article={article} index={index} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default BlogPage;
