
import React from 'react';
import { Helmet } from 'react-helmet';
import { Mail, MapPin, Phone } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';

const ContactPage = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'contato@achadinhos.com.br',
      link: 'mailto:contato@achadinhos.com.br'
    },
    {
      icon: Phone,
      title: 'Telefone',
      content: '(11) 98765-4321',
      link: 'tel:+5511987654321'
    },
    {
      icon: MapPin,
      title: 'Localização',
      content: 'São Paulo, SP - Brasil',
      link: null
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contato - Achadinhos por Aí</title>
        <meta name="description" content="Entre em contato conosco. Estamos prontos para responder suas dúvidas e ouvir suas sugestões." />
      </Helmet>

      <Header />

      <main className="py-12 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
              Entre em contato
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tem alguma dúvida ou sugestão? Adoraríamos ouvir você
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-6" style={{ textWrap: 'balance' }}>
                  Informações de contato
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-muted-foreground hover:text-primary transition-colors duration-200"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-4">Horário de atendimento</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Segunda a Sexta: 9h às 18h</p>
                  <p>Sábado: 9h às 13h</p>
                  <p>Domingo: Fechado</p>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-3">Parcerias e colaborações</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Interessado em parceria ou colaboração? Entre em contato através do formulário 
                  ou envie um email para parcerias@achadinhos.com.br
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ContactPage;
