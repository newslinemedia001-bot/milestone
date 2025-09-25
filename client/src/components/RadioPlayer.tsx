import { Volume2, Radio, Globe } from 'lucide-react';

export function RadioPlayer() {
  return (
    <section id="radio" className="bg-gradient-to-b from-primary/5 to-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="live-indicator w-3 h-3 rounded-full"></div>
            <span className="text-sm font-semibold text-primary uppercase tracking-wide" data-testid="live-status">
              Live on Air
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="radio-title">
            Milestone Institute Radio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="radio-description">
            Broadcasting educational content, inspiring stories, and community news 24/7
          </p>
        </div>

        {/* Radio Player Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-xl shadow-lg p-6 border border-border">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="now-playing-title">
                Now Playing
              </h3>
              <p className="text-muted-foreground" data-testid="current-show">
                Educational Hour with Dr. Wachira
              </p>
            </div>
            
            {/* Asura Radio Player Iframe */}
            <div className="w-full bg-muted rounded-lg overflow-hidden">
              <iframe 
                src="https://a4.asurahosting.com/public/milestone/embed?theme=light&autoplay=1" 
                frameBorder="0" 
                style={{ width: '100%', minHeight: '150px', border: 0 }}
                allow="autoplay"
                title="Milestone Radio Player"
                data-testid="radio-iframe"
              />
            </div>

            {/* Player Controls Info */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-muted rounded-lg" data-testid="feature-audio">
                <Volume2 className="text-primary text-xl mb-2 mx-auto" />
                <p className="text-sm font-medium">Crystal Clear Audio</p>
              </div>
              <div className="p-4 bg-muted rounded-lg" data-testid="feature-live">
                <Radio className="text-primary text-xl mb-2 mx-auto" />
                <p className="text-sm font-medium">Live Broadcasting</p>
              </div>
              <div className="p-4 bg-muted rounded-lg" data-testid="feature-global">
                <Globe className="text-primary text-xl mb-2 mx-auto" />
                <p className="text-sm font-medium">Global Reach</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
