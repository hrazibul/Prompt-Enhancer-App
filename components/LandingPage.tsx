import React, { useState } from 'react';
import { SparklesIcon, MailIcon, LockIcon } from './icons';
import { auth, db } from '../services/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Create user document in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            email: user.email,
            createdAt: serverTimestamp(),
        });

      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // App.tsx listens to auth changes, so we don't strictly need to call onLogin manually,
      // but keeping it for prop consistency or if extra logic is needed.
      onLogin(); 
    } catch (err: any) {
      // console.error("Auth error:", err); // Suppressed to prevent console noise for handled errors
      let errorMessage = "Authentication failed. Please try again.";
      
      const errorCode = err.code;
      const errorMsg = err.message || '';

      if (errorCode === 'auth/email-already-in-use' || errorMsg.includes('email-already-in-use')) {
        setIsSignUp(false);
        errorMessage = "Account already exists. Please sign in with your password.";
      } else if (errorCode === 'auth/invalid-email' || errorMsg.includes('invalid-email')) {
        errorMessage = "Invalid email address.";
      } else if (errorCode === 'auth/weak-password' || errorMsg.includes('weak-password')) {
        errorMessage = "Password should be at least 6 characters.";
      } else if (
        errorCode === 'auth/user-not-found' || 
        errorCode === 'auth/wrong-password' || 
        errorCode === 'auth/invalid-credential' ||
        errorMsg.includes('invalid-credential')
      ) {
        errorMessage = "Invalid email or password.";
      } else if (errorMsg) {
         // Try to make the raw message more readable
         errorMessage = errorMsg.replace('Firebase: ', '').replace('Error (auth/', '').replace(').', '');
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0d0d0d] font-sans">
       {/* Left Side - Auth Form */}
       <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12 lg:p-24 relative z-10">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                 <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px]" />
                 <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/5 blur-[120px]" />
            </div>
            
            <div className="max-w-md w-full mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <div className="bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                         <SparklesIcon className="w-6 h-6 text-emerald-400" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">Enhanced Prompt</span>
                </div>

                <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4 tracking-tight leading-tight pb-1">
                        Enhance Your AI Prompts
                    </h1>
                    <p className="text-gray-400 text-lg mb-2">
                        Transform your prompts into powerful, detailed instructions that get better results from AI models.
                    </p>
                    <p className="text-gray-500 text-sm">
                        Choose your enhancement mode and see the difference.
                    </p>
                </div>

                <div className="mb-6">
                     <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                        {isSignUp ? 'Get Started' : 'Welcome Back'}
                     </h2>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-900/30 border border-red-800 rounded-lg text-red-300 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 ml-1">Email</label>
                        <div className="relative group">
                            <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-gray-900/50 border border-gray-700/70 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2 ml-1">Password</label>
                        <div className="relative group">
                            <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-900/50 border border-gray-700/70 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.01] shadow-lg shadow-emerald-500/20 mt-6 flex items-center justify-center"
                    >
                        {loading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            isSignUp ? 'Sign Up' : 'Sign In'
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400">
                        {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                        <button 
                            onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
                            className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors ml-1 hover:underline"
                        >
                            {isSignUp ? 'Sign in' : 'Sign up'}
                        </button>
                    </p>
                </div>
            </div>
            
            <div className="mt-12 text-xs text-gray-600 text-center max-w-md mx-auto">
                By continuing, you agree to our Terms of Service and Privacy Policy.
            </div>
       </div>

       {/* Right Side - Video Preview */}
       <div className="hidden md:block md:w-1/2 relative bg-gray-900 overflow-hidden">
            {/* Abstract Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop')" }}
            ></div>
            
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent"></div>
            
            <div className="relative h-full flex flex-col items-center justify-center p-12 z-10">
                <div className="mb-8 text-center max-w-lg">
                     <h2 className="text-3xl font-bold text-white mb-3">See it in Action</h2>
                     <p className="text-gray-300">Watch how Enhanced Prompt transforms your ideas into precise instructions.</p>
                </div>

                <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-gray-700/50 bg-black relative group">
                    {/* Vimeo Embed */}
                    <iframe 
                        src="https://player.vimeo.com/video/856868663?background=1&autoplay=1&loop=1&byline=0&title=0"
                        className="w-full h-full absolute inset-0 group-hover:scale-105 transition-transform duration-700" 
                        frameBorder="0" 
                        allow="autoplay; fullscreen; picture-in-picture" 
                        allowFullScreen
                        title="App Demo"
                    ></iframe>
                    
                    {/* Play button overlay (aesthetic only since video is autoplay background) */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-lg">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                        </div>
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
};