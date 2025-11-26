import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PromptEnhancer } from './components/PromptEnhancer';
import { AccordionSection } from './components/AccordionSection';
import { ExamplePrompts } from './components/ExamplePrompts';
import { HistorySection } from './components/HistorySection';
import { ApiKeyModal } from './components/ApiKeyModal';
import { LandingPage } from './components/LandingPage';
import { auth } from './services/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setIsAuthenticated(true);
        // If we are logged in but don't have an API key in state yet, prompt for it
        // Note: In a real app, you might store the API key in a database or local storage
        if (!apiKey) {
            // Check if key is in local storage first to avoid re-prompting on refresh
            const storedKey = localStorage.getItem('gemini_api_key');
            if (storedKey) {
                setApiKey(storedKey);
            } else {
                setIsApiKeyModalOpen(true);
            }
        }
      } else {
        setIsAuthenticated(false);
        setApiKey('');
      }
      setLoadingAuth(false);
    });

    return () => unsubscribe();
  }, [apiKey]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setIsAuthenticated(false);
      setApiKey('');
      setPrompt('');
      localStorage.removeItem('gemini_api_key');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleExampleClick = (exampleText: string) => {
    setPrompt(exampleText);
    const enhancerElement = document.getElementById('enhancer');
    if (enhancerElement) {
      enhancerElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApiKeySave = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
    setIsApiKeyModalOpen(false);
  };

  if (loadingAuth) {
    return (
        <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
        </div>
    );
  }

  // Landing Page View
  if (!isAuthenticated) {
    return <LandingPage onLogin={() => {}} />;
  }

  // Main App View
  return (
    <div className="min-h-screen bg-[#0d0d0d] text-gray-300 font-sans antialiased">
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0, #10B981 0%, transparent 40%)',
        }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header onSignOut={handleSignOut} />
        <main className="flex-grow container mx-auto px-4 pb-12 md:pb-20">
          
          <div id="enhancer">
            <PromptEnhancer 
              prompt={prompt}
              onPromptChange={setPrompt}
              apiKey={apiKey}
              userId={user?.uid}
            />
          </div>
          
          {user && <HistorySection userId={user.uid} onSelectPrompt={handleExampleClick} />}

          <ExamplePrompts onExampleClick={handleExampleClick} />

          <AccordionSection />
        </main>
        <Footer />
      </div>
      
      <ApiKeyModal isOpen={isApiKeyModalOpen} onSave={handleApiKeySave} />
    </div>
  );
}

export default App;