import { Volume2, Radio, Globe } from 'lucide-react';

export function RadioPlayer() {
  return (
    <section id="radio" className="bg-gradient-to-br from-primary/10 via-secondary/20 to-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="live-indicator w-4 h-4 rounded-full animate-pulse"></div>
            <span className="text-lg font-bold text-primary uppercase tracking-wider" data-testid="live-status">
              Live on Air
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4" data-testid="radio-title">
            Milestone Institute Radio
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="radio-description">
            Broadcasting educational excellence, inspiring stories, and community news 24/7. 
            Empowering minds through quality education and communication.
          </p>
        </div>

        {/* Radio Player Container */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border/20 backdrop-blur-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-3" data-testid="now-playing-title">
                Now Playing
              </h3>
              <p className="text-lg text-muted-foreground" data-testid="current-show">
                Educational Hour with Dr. Wachira
              </p>
              <div className="mt-4 flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
            
            {/* Asura Radio Player Iframe */}
            <div className="w-full bg-gradient-to-r from-secondary/10 to-primary/5 rounded-xl overflow-hidden shadow-inner p-2">
              <iframe 
                src="https://a4.asurahosting.com/public/milestone/embed?theme=light&autoplay=1" 
                frameBorder="0" 
                style={{ width: '100%', minHeight: '200px', border: 0 }}
                allow="autoplay"
                title="Milestone Radio Player"
                className="rounded-lg"
                data-testid="radio-iframe"
              />
            </div>

            {/* Player Features */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-xl border border-border/10" data-testid="feature-audio">
                <Volume2 className="text-primary text-2xl mb-3 mx-auto" />
                <h4 className="font-semibold text-primary mb-2">Crystal Clear Audio</h4>
                <p className="text-sm text-muted-foreground">High-quality streaming for the best listening experience</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-primary/10 to-secondary/5 rounded-xl border border-border/10" data-testid="feature-live">
                <Radio className="text-primary text-2xl mb-3 mx-auto" />
                <h4 className="font-semibold text-primary mb-2">Live Broadcasting</h4>
                <p className="text-sm text-muted-foreground">Real-time educational content and community news</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-secondary/10 to-primary/5 rounded-xl border border-border/10" data-testid="feature-global">
                <Globe className="text-primary text-2xl mb-3 mx-auto" />
                <h4 className="font-semibold text-primary mb-2">Global Reach</h4>
                <p className="text-sm text-muted-foreground">Connect with listeners worldwide, anytime, anywhere</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
