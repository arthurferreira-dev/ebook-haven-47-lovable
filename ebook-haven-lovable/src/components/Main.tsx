import { Card } from "./Card";
import BannerInsta from "../assets/ebook-instagram-C7dkdEG-.png";
import BannerExtra from "../assets/ebook-renda-extra-5cDjhJ-a.png";
import BannerCorpo from "../assets/ebook-corpo-vida-BhSNihjc.png";
import { MessageCircle } from 'lucide-react';

export const Main = () => {
  return (
    <main>
      <section
        id="home"
        className="relative min-h-[600px] flex items-center justify-center bg-linear-to-b from-primary-light to-background overflow-hidden"
      >
        <div
          id="hero-banner-div"
          className="absolute inset-0 bg-cover bg-center opacity-10"
        ></div>
        <div className="container mx-auto px-4 py-20 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground animate-fade-in">
            Transforme sua vida com nossos eBooks!
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto">
            Aprenda, cresça e conquiste seus objetivos com os melhores conteúdos
            digitais.
          </p>
          <button className="inline-flex bg-[rgb(40, 175, 96)] items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-11 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Confira nossos eBooks
          </button>
        </div>
      </section>
      <section id="produtos" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
            Nossos eBooks
          </h2>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <Card
              src={BannerInsta}
              title="Dominando o Instagram"
              description="O guia completo para começar do zero e se tornar um expert no Instagram."
              url=""
            />
            <Card
              src={BannerExtra}
              title="Renda Extra em Casa"
              description="Guia completo com ideias práticas e comprovadas para ganhar dinheiro trabalhando de casa."
              url=""
            />
            <Card
              src={BannerCorpo}
              title="Seu Corpo e Sua Vida"
              description="Transforme seu corpo e melhore sua qualidade de vida com este guia completo de saúde e bem-estar."
              url=""
            />
          </div>
        </div>
      </section>
      <section
        id="contato"
        className="py-20 bg-linear-to-b from-background to-primary-light text-center"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6 text-foreground">
            Fale Conosco
          </h2>
          <p className="text-xl mb-8 text-muted-foreground max-w-2xl mx-auto">
            Tem dúvidas ou sugestões? Entre em contato pelo WhatsApp ou e-mail.
          </p>
          <a
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-11 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
            href="/zap"
          >
            <MessageCircle />
            Whattsapp
          </a>
        </div>
      </section>
    </main>
  );
};