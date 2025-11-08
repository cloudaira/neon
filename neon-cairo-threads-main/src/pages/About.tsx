import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Cart } from '@/components/Cart';
import { Sparkles, Users, Zap } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Cart />

      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              The <span className="text-gradient">Vibe</span> Movement
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              More than fashion. It's a statement. A culture. A revolution built by Egyptian Gen Z.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg prose-invert">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                VIBE started in the streets of Cairo—where youth culture meets ancient history, where neon lights dance on thousand-year-old walls. We saw a generation ready to break free from the ordinary, hungry for fashion that speaks their language.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We're not just selling clothes. We're creating a movement that celebrates individuality, creativity, and the bold spirit of Egyptian Gen Z. Every piece is designed to make you feel fearless, authentic, and unapologetically you.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From the neighborhoods of Zamalek to the energy of Alexandria, from the vibes of El Gouna to the pulse of New Cairo—this is fashion for the future, designed in the present, inspired by our roots.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="container mx-auto px-4 mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            What We <span className="text-gradient">Stand For</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4 p-8 rounded-xl bg-card border border-border hover-glow transition-all">
              <div className="w-20 h-20 rounded-full gradient-primary mx-auto flex items-center justify-center">
                <Sparkles className="h-10 w-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Authenticity</h3>
              <p className="text-muted-foreground">
                No copies. No fakes. Just original designs that reflect who you really are.
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl bg-card border border-border hover-glow transition-all">
              <div className="w-20 h-20 rounded-full gradient-accent mx-auto flex items-center justify-center">
                <Users className="h-10 w-10 text-accent-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Community</h3>
              <p className="text-muted-foreground">
                Built by Gen Z, for Gen Z. We listen to our community and evolve with you.
              </p>
            </div>

            <div className="text-center space-y-4 p-8 rounded-xl bg-card border border-border hover-glow transition-all">
              <div className="w-20 h-20 rounded-full gradient-primary mx-auto flex items-center justify-center">
                <Zap className="h-10 w-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold">Innovation</h3>
              <p className="text-muted-foreground">
                Pushing boundaries with futuristic designs that blend tech, art, and streetwear.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-card border border-border rounded-2xl p-12 space-y-6 hover-glow">
            <h2 className="text-4xl md:text-5xl font-bold">
              Join the <span className="text-gradient">Revolution</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Follow us on Instagram and TikTok to be part of the movement. Share your VIBE with #OwnYourVibe
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
              >
                Follow on Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-lg gradient-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity glow-accent"
              >
                Follow on TikTok
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
