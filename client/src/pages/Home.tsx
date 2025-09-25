import { useState } from 'react';
import { Header } from '@/components/Header';
import { RadioPlayer } from '@/components/RadioPlayer';
import { NewsSection } from '@/components/NewsSection';
import { Footer } from '@/components/Footer';
import { AdminPanel } from '@/components/AdminPanel';

export default function Home() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header onAdminClick={() => setIsAdminOpen(true)} />
      <main>
        <RadioPlayer />
        <NewsSection />
      </main>
      <Footer />
      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}
