import React from 'react';
import { 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  LayoutTemplate, 
  ArrowRight, 
  CheckCircle2, 
  FileText,
  MousePointer2
} from 'lucide-react';
import AuthButton from './AuthButton';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-base-100 font-sans text-base-content selection:bg-primary/20">
      {/* --- NAVBAR --- */}
      <nav className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 px-4 md:px-12 border-b border-base-200">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <FileText className="w-6 h-6 text-primary-content" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-primary">CV<span className="text-secondary">Genius</span></span>
          </div>
        </div>
        <div className="flex-none gap-4">
            <AuthButton />
          {/*<button className="btn btn-ghost btn-sm hidden md:inline-flex"> </button>
          <button className="btn btn-primary btn-sm gap-2">
            Essayer gratuitement
            <ArrowRight className="w-4 h-4" />
          </button> */}
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="hero py-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-base-100 to-base-100">
        <div className="hero-content text-center flex-col max-w-5xl">
          <div className="badge badge-outline badge-primary mb-6 py-4 px-6 gap-2 font-medium bg-primary/5 border-primary/20">
            <Sparkles className="w-4 h-4" />
           {` L'intelligence artificielle au service de votre carrière`}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
            Le job de vos rêves mérite <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-secondary">
              {`mieux qu'un document Word.`}
            </span>
          </h1>
          
          <p className="py-8 text-lg md:text-xl text-base-content/70 max-w-2xl leading-relaxed">
            Créez un CV professionnel et percutant en moins de 10 minutes. 
            Optimisé pour passer les filtres de recrutement et marquer les esprits dès le premier regard.
          </p>
          
          <div className="flex gap-4 flex-wrap justify-center">
            <button className="btn btn-primary btn-lg shadow-xl shadow-primary/20 px-8 group">
              Créer mon CV maintenant
              <Zap className="w-5 h-5 ml-2 group-hover:fill-current transition-all" />
            </button>
            <button className="btn btn-outline btn-lg px-8 border-base-300 hover:bg-base-200 hover:text-base-content">
              <LayoutTemplate className="w-5 h-5 mr-2" />
              Voir les modèles
            </button>
          </div>
          
          {/* Mockup avec icône flottante */}
          <div className="mt-16 w-full relative max-w-4xl">
            <div className="absolute -top-6 -right-6 md:right-10 bg-secondary text-secondary-content p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce hidden md:flex">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-bold">Score ATS: 98%</span>
            </div>
            <div className="border border-base-300 rounded-3xl p-3 bg-white/50 backdrop-blur shadow-2xl overflow-hidden">
               <div className="bg-base-200 rounded-2xl aspect-[16/9] flex items-center justify-center relative border border-base-300">
                  <div className="text-base-content/30 flex flex-col items-center gap-4">
                    <MousePointer2 className="w-12 h-12 opacity-20 animate-pulse" />
                    <span className="text-sm font-medium uppercase tracking-widest">Éditeur Interactif</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <div className="flex flex-col items-start gap-4 p-6 rounded-3xl hover:bg-base-200/50 transition-colors">
            <div className="w-14 h-14 bg-primary/10 text-primary flex items-center justify-center rounded-2xl">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold">Rapidité Éclaire</h3>
            <p className="text-base-content/60 leading-relaxed">
              Ne perdez plus des heures sur la mise en page. Remplissez vos infos, nous nous occupons du reste.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-start gap-4 p-6 rounded-3xl hover:bg-base-200/50 transition-colors">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 flex items-center justify-center rounded-2xl">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold">Score ATS Garanti</h3>
            <p className="text-base-content/60 leading-relaxed">
              Nos templates sont conçus pour passer les algorithmes de tri sans perdre une seule donnée.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-start gap-4 p-6 rounded-3xl hover:bg-base-200/50 transition-colors">
            <div className="w-14 h-14 bg-secondary/10 text-secondary flex items-center justify-center rounded-2xl">
              <LayoutTemplate className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold">Design Premium</h3>
            <p className="text-base-content/60 leading-relaxed">
              Des styles modernes et élégants approuvés par des recruteurs de grands groupes.
            </p>
          </div>
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-neutral text-neutral-content rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">{`Le futur de votre carrière commence ici.`}</h2>
            <p className="mb-10 text-lg opacity-80 max-w-xl mx-auto">{`Bâtissez votre avenir, une section à la fois, avec l'outil le plus intuitif du marché`}.</p>
            <button className="btn btn-primary btn-lg px-12 rounded-full border-none">
              Démarrer gratuitement
            </button>
          </div>
          {/* Décoration d'arrière-plan */}
          <FileText className="absolute -bottom-10 -left-10 w-64 h-64 opacity-5 rotate-12 text-white" />
          <Sparkles className="absolute -top-10 -right-10 w-64 h-64 opacity-5 -rotate-12 text-white" />
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer p-10 bg-base-100 text-base-content border-t border-base-200">
        <aside className="gap-4">
          <div className="flex items-center gap-2">
             <FileText className="w-6 h-6 text-primary" />
             <span className="text-xl font-black">CVGenius</span>
          </div>
          <p className="max-w-xs text-base-content/50">
            {`            Simplifier la recherche d'emploi grâce à la technologie et au design.`}
          </p>
        </aside>
        <nav>
          <h6 className="footer-title opacity-100">Produit</h6> 
          <a className="link link-hover opacity-60">Modèles</a>
          <a className="link link-hover opacity-60">Tarifs</a>
          <a className="link link-hover opacity-60">IA Générative</a>
        </nav>
        <nav>
          <h6 className="footer-title opacity-100">Support</h6> 
          <a className="link link-hover opacity-60">Contact</a>
          <a className="link link-hover opacity-60">Guide Carrière</a>
        </nav>
      </footer>
    </div>
  );
};

export default LandingPage;