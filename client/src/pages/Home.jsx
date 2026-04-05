import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { getHistory } from "@/lib/api";
import { useImageStore } from "@/store/imageStore";
import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import RecentImages from "@/components/home/RecentImages";

function Home() {
  const recentImages = useImageStore((state) => state.recentImages);
  const setRecentImages = useImageStore((state) => state.setRecentImages);
  const setError = useImageStore((state) => state.setError);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    async function loadRecent() {
      try {
        const payload = await getHistory({ page: 1, pageSize: 6 });
        setRecentImages(payload.items || []);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Failed to load recent images",
        );
      }
    }

    if (!recentImages.length) {
      loadRecent();
    }
  }, [recentImages.length, setError, setRecentImages]);

  return (
    <div className="noise-overlay min-h-screen">
      <Navbar />
      <main className="pt-18">
        <HeroSection />
        <ShowcaseSection images={recentImages} isVisible={isVisible} />
        <FeaturesSection isVisible={isVisible} />
        <HowItWorksSection isVisible={isVisible} />
        <TestimonialsSection isVisible={isVisible} />
        <CTASection isVisible={isVisible} />
      </main>
      <Footer />
    </div>
  );
}

function ShowcaseSection({ images, isVisible }) {
  return (
    <section id="gallery" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      <div className="absolute inset-0 dot-pattern opacity-30"></div>
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[128px] animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-[128px] animate-blob animation-delay-200"></div>
      
      <Container className="relative">
        <div className="text-center mb-16">
          <div className={`inline-block transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur">
              Gallery Showcase
            </span>
          </div>
          <h2 className={`mt-8 text-5xl md:text-7xl font-bold font-heading transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            Your <span className="text-gradient-animated">Creative Vision</span>
          </h2>
          <p className={`mx-auto mt-6 max-w-xl text-lg text-muted-foreground transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            See what others are creating with ByteCanvas
          </p>
        </div>
        <RecentImages images={images} />
      </Container>
    </section>
  );
}

function FeaturesSection({ isVisible }) {
  const features = [
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
        </svg>
      ),
      title: "Text to Image",
      description: "Transform your ideas into stunning visuals with simple text descriptions"
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      ),
      title: "High Quality Output",
      description: "Generate professional-grade images with state-of-the-art models"
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Instant Generation",
      description: "Get your images in seconds with our optimized inference pipeline"
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      ),
      title: "Download & Share",
      description: "Export your creations in multiple formats and share instantly"
    }
  ];

  return (
    <section id="features" className="relative py-32 overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] animate-blob"></div>
      <div className="absolute right-0 top-2/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] animate-blob animation-delay-400"></div>
      <div className="absolute inset-0 grid-pattern opacity-50"></div>
      
      <Container className="relative">
        <div className="text-center mb-20">
          <h2 className={`text-5xl md:text-7xl font-bold font-heading transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            Why <span className="text-gradient">ByteCanvas</span>
          </h2>
          <p className={`mx-auto mt-6 max-w-xl text-lg text-muted-foreground transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            Everything you need to bring your imagination to life
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-500 hover:bg-white/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 hover-lift transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-all duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="relative mb-3 text-xl font-semibold font-heading">{feature.title}</h3>
              <p className="relative text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function HowItWorksSection({ isVisible }) {
  const steps = [
    {
      number: "01",
      title: "Write Your Prompt",
      description: "Describe what you want to see in plain English. The more detailed, the better."
    },
    {
      number: "02",
      title: "AI Generates",
      description: "Our AI model interprets your description and creates a unique image."
    },
    {
      number: "03",
      title: "Download & Share",
      description: "Save your creation or share it directly to your favorite platforms."
    }
  ];

  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      
      <Container className="relative">
        <div className="text-center mb-20">
          <h2 className={`text-5xl md:text-7xl font-bold font-heading transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className={`mx-auto mt-6 max-w-xl text-lg text-muted-foreground transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            Create stunning images in three simple steps
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`relative text-center group transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
              style={{ transitionDelay: `${index * 150 + 400}ms` }}
            >
              <div className="relative mb-8 inline-flex">
                <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 font-heading text-4xl font-bold text-primary backdrop-blur transition-all duration-500 group-hover:scale-110 group-hover:border-primary/50">
                  {step.number}
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-semibold font-heading">{step.title}</h3>
              <p className="mx-auto max-w-xs text-muted-foreground">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-[60%] hidden w-[80%] md:block">
                  <svg className="h-8 w-full text-primary/30" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TestimonialsSection({ isVisible }) {
  const testimonials = [
    {
      quote: "ByteCanvas has transformed how I visualize my creative ideas. The quality is stunning.",
      author: "Sarah Chen",
      role: "Digital Artist"
    },
    {
      quote: "Incredibly fast and intuitive. I can generate multiple variations in minutes.",
      author: "Marcus Rivera",
      role: "Product Designer"
    },
    {
      quote: "The best AI image generator I've used. Simple yet powerful.",
      author: "Yuki Tanaka",
      role: "Content Creator"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]"></div>
      
      <Container className="relative">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold font-heading transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
            Loved by <span className="text-gradient">Creators</span>
          </h2>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-500 hover:bg-white/10 hover:border-primary/30 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <svg className="h-8 w-8 text-primary/50 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.748-9.193 8.995-9.193s8.995 3.489 8.995 9.193c0 5.704-3.748 9.193-8.995 9.193-1.037 0-2-.165-2.86-.476l.86-1.851c.7.165 1.462.276 2 .276 3.859 0 6.995-2.986 6.995-6.918s-3.136-6.918-6.995-6.918c-3.859 0-6.995 2.986-6.995 6.918v7.391h7.017zm-10.017 0v-7.391c0-5.704 3.748-9.193 8.995-9.193s8.995 3.489 8.995 9.193c0 5.704-3.748 9.193-8.995 9.193-1.037 0-2-.165-2.86-.476l.86-1.851c.7.165 1.462.276 2 .276 3.859 0 6.995-2.986 6.995-6.918s-3.136-6.918-6.995-6.918c-3.859 0-6.995 2.986-6.995 6.918v7.391h-7.017z"/>
              </svg>
              <p className="mb-6 text-lg text-foreground/90">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CTASection({ isVisible }) {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-blob"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-blob animation-delay-400"></div>
      
      <Container>
        <div className={`relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/20 via-card to-primary/10 p-12 md:p-20 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}>
          <div className="absolute inset-0 grid-pattern opacity-10"></div>
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/30 blur-[100px]"></div>
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary/30 blur-[100px]"></div>
          
          <div className="relative">
            <h2 className="text-5xl md:text-7xl font-bold font-heading">
              Start Creating Today
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Join thousands of creators bringing their imagination to life with ByteCanvas
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#generate"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-8 font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 hover:scale-105"
              >
                Generate Your First Image
              </a>
              <a
                href="/history"
                className="inline-flex h-14 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-8 font-medium backdrop-blur transition-all duration-300 hover:bg-white/10 hover:border-white/30"
              >
                View Gallery
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-card/50">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary to-primary/60"></div>
            <span className="font-heading font-semibold">ByteCanvas</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Powered by Bytez · Built with FastAPI & React
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Home;
