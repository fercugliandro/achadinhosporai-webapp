
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ComparisonTable from '@/components/ComparisonTable.jsx';

const ComparisonsPage = () => {
  const comparisons = [
    {
      title: 'Fone JBL Tune 510BT vs Sony WH-CH510',
      products: [
        {
          name: 'JBL Tune 510BT',
          price: 'R$ 189,90',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
          specs: ['Bluetooth 5.0', 'Bateria: 40h', 'Peso: 160g', 'Dobrável'],
          pros: ['Bateria excepcional', 'Som equilibrado', 'Preço competitivo'],
          cons: ['Sem ANC', 'Plástico básico'],
          amazonLink: '#',
          recommended: true
        },
        {
          name: 'Sony WH-CH510',
          price: 'R$ 169,90',
          image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
          specs: ['Bluetooth 5.0', 'Bateria: 35h', 'Peso: 132g', 'Dobrável'],
          pros: ['Mais leve', 'Preço mais baixo', 'Confortável'],
          cons: ['Bateria menor', 'Som menos potente'],
          amazonLink: '#',
          recommended: false
        }
      ]
    },
    {
      title: 'Smartwatch Xiaomi Mi Band 7 vs Amazfit Band 7',
      products: [
        {
          name: 'Xiaomi Mi Band 7',
          price: 'R$ 247,50',
          image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop',
          specs: ['Tela: 1.62" AMOLED', '5ATM', '110+ modos', 'SpO2'],
          pros: ['Tela maior e mais brilhante', 'Bateria dura 14 dias', 'Interface intuitiva'],
          cons: ['GPS depende do celular', 'Poucas pulseiras oficiais'],
          amazonLink: '#',
          recommended: false
        },
        {
          name: 'Amazfit Band 7',
          price: 'R$ 279,00',
          image: 'https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=500&h=500&fit=crop',
          specs: ['Tela: 1.47" AMOLED', '5ATM', '120+ modos', 'GPS integrado'],
          pros: ['GPS integrado', 'Mais modos esportivos', 'Alexa integrada'],
          cons: ['Preço mais alto', 'Bateria dura 12 dias'],
          amazonLink: '#',
          recommended: true
        }
      ]
    },
    {
      title: 'Tablet Samsung Galaxy Tab A8 vs Lenovo Tab M10',
      products: [
        {
          name: 'Samsung Galaxy Tab A8',
          price: 'R$ 1.199,00',
          image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500&h=500&fit=crop',
          specs: ['Tela: 10.5" TFT', 'RAM: 4GB', '64GB', '7.040mAh'],
          pros: ['Tela grande e nítida', 'Quad speakers Dolby Atmos', 'Bom desempenho'],
          cons: ['Câmera mediana', 'Carregamento lento'],
          amazonLink: '#',
          recommended: true
        },
        {
          name: 'Lenovo Tab M10 Plus',
          price: 'R$ 999,00',
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop',
          specs: ['Tela: 10.3" IPS', 'RAM: 4GB', '64GB', '5.000mAh'],
          pros: ['Preço mais acessível', 'Design elegante', 'Modo Kids incluído'],
          cons: ['Bateria menor', 'Processador menos potente'],
          amazonLink: '#',
          recommended: false
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Comparações de produtos - Achadinhos por Aí</title>
        <meta name="description" content="Compare produtos lado a lado com especificações, prós e contras detalhados. Tome a melhor decisão de compra." />
      </Helmet>

      <Header />

      <main className="py-12 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
              Comparações detalhadas
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Compare produtos lado a lado para encontrar a melhor opção para suas necessidades
            </p>
          </div>

          <div className="space-y-12">
            {comparisons.map((comparison, index) => (
              <ComparisonTable key={index} comparison={comparison} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ComparisonsPage;
