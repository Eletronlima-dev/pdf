import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Calculator } from "lucide-react";
import Header from "@/components/header";
import Preloader from "@/components/preloader";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };


  if (showPreloader) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <Header />
      {/* Call to Action Section */}
      <section className="py-20" style={{ backgroundColor: '#22c55e' }}>
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronto para começar seu projeto?</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Solicite um orçamento personalizado e descubra como podemos ajudar você.
          </p>
          <Link href="/orcamento">
            <button 
              className="inline-flex items-center bg-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 hover:shadow-lg transition-all duration-300"
              style={{ color: '#22c55e' }}
            >
              <Calculator className="mr-2" size={20} />
              Solicitar Orçamento
            </button>
          </Link>
        </div>
      </section>
      
      {/* Footer com EletronLima */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">
            <span className="text-tech-gray">Eletron</span>
            <span className="lima-green">Lima</span>
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Energia solar e soldas especializadas
          </p>
        </div>
      </footer>
    </div>
  );
}
