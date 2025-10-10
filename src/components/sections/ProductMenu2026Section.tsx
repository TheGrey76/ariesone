import { useInView } from "react-intersection-observer";
import { Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductMenu2026Section = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleDownloadPDF = () => {
    // Placeholder for PDF download functionality
    console.log("Download PDF");
  };

  return (
    <section 
      ref={ref}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-[#0A1628] via-[#0D2847] to-[#1a3a5c]"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-6">
            <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-teal-400 to-blue-500 bg-clip-text text-transparent mb-2">
              AIRES
            </h2>
            <p className="text-teal-400 text-sm tracking-[0.3em] font-light">
              DRIVEN DECISIONS
            </p>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            PRODUCT MENU 2026
          </h3>
          <Button 
            onClick={handleDownloadPDF}
            variant="outline"
            className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm"
          >
            <Download className="mr-2 h-4 w-4" />
            Scarica PDF
          </Button>
        </div>

        {/* Private Equity Section */}
        <div className={`mb-20 transition-all duration-1000 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8">
            <h4 className="text-3xl font-bold text-teal-400 mb-2">1. Private Equity</h4>
            <p className="text-white/70 text-lg">Focus: Resilienza, Crescita Tecnologica, Mercati Secondari</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Real Economy */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">A. Real Economy & Tech-Driven Buyouts</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Integrazione AI per produttività e automazione industriale</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Settori in trasformazione tramite modelli digitali</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Focus su mobilità sostenibile e tecnologie emergenti</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Thematic PE */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">B. Thematic PE - ESG & Impact Investing</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Investimenti ambientali e transizione energetica</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Equità sociale e governance aziendale</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Appeal per investitori orientati all'impatto</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Secondary */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">C. Secondary & Continuation Funds</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Opportunità di mercato per hold più lunghi</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Strategia di continuità per asset di successo</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Gestione ottimizzata delle exit</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Hedge Funds Section */}
        <div className={`mb-20 transition-all duration-1000 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8">
            <h4 className="text-3xl font-bold text-teal-400 mb-2">2. Hedge Funds & Liquid Alternatives</h4>
            <p className="text-white/70 text-lg">Focus: Gestione della Volatilità, Strategie Macro, Asset Reali</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Global Macro */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">A. Global Macro & Trend Following</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Sfruttamento di trend macroeconomici</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Trading su equity, tassi, FX</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Systematic */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">B. Systematic & Quant Strategies</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Approccio quantitativo basato su ricerca</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Programmi di trading sistematico</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Gold & Commodity */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">C. Gold & Commodity Strategies</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Diversificazione tramite asset fisici</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Hedging contro inflazione</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Digital Asset */}
            <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-xl font-bold text-white mb-4">D. Digital Asset Certificates</h5>
              <ul className="space-y-3 text-white/80 mb-6">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Fondi tokenizzati market neutral</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>ETF/ETN con collaterale</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-2">•</span>
                  <span>Focus su yield e innovazione</span>
                </li>
              </ul>
              <Button 
                variant="ghost" 
                className="text-teal-400 hover:text-teal-300 hover:bg-teal-400/10 w-full justify-between group-hover:translate-x-2 transition-transform"
              >
                Scopri di più
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Cross-Sector Themes */}
        <div className={`transition-all duration-1000 delay-400 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8">
            <h4 className="text-3xl font-bold text-teal-400 mb-2">3. Cross-Sector Themes 2026</h4>
            <p className="text-white/70 text-lg">Focus: Digitalizzazione, Sostenibilità, Convergenza del Credito</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-2xl font-bold text-white mb-4">AI Everywhere</h5>
              <p className="text-white/80 text-lg">Automazione intensiva cross-industry</p>
            </div>

            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-2xl font-bold text-white mb-4">Private Credit Expansion</h5>
              <p className="text-white/80 text-lg">Espansione in nuovi settori</p>
            </div>

            <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-teal-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20">
              <h5 className="text-2xl font-bold text-white mb-4">Digital Assets & Tokenization</h5>
              <p className="text-white/80 text-lg">Nuove opportunità di liquidità</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-white/70 text-lg mb-6">
            Interessato ad approfondire le nostre strategie di investimento?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="default"
              className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg"
              onClick={() => window.location.href = 'mailto:info@airesdata.net'}
            >
              Contattaci
            </Button>
            <Button 
              variant="outline"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm px-8 py-6 text-lg"
              onClick={handleDownloadPDF}
            >
              <Download className="mr-2 h-5 w-5" />
              Scarica il Menu Completo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductMenu2026Section;