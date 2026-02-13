"use client";

import { 
  SignInButton, 
  SignUpButton, 
  UserButton, 
  useUser 
} from "@clerk/nextjs";
import { LogIn, Loader2, Zap, LayoutDashboard } from "lucide-react";
import Link from 'next/link';

const AuthButton = () => {
  const { isSignedIn, isLoaded } = useUser();

  // 1. État de chargement initial (évite le saut de contenu)
  if (!isLoaded) {
    return (
      <button className="btn btn-ghost btn-sm">
        <Loader2 className="w-4 h-4 animate-spin opacity-50" />
      </button>
    );
  }

  // 2. État : Utilisateur Connecté
  if (isSignedIn) {
    return (
      <div className="flex items-center gap-3">
        {/* Bouton Dashboard */}
        <Link 
          href="/dashboard"
          className="btn btn-ghost btn-sm gap-2 font-medium hidden sm:flex hover:bg-primary/10 hover:text-primary transition-colors"
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>

        {/* Avatar avec menu Clerk */}
        <UserButton 
          afterSignOutUrl="/" 
          appearance={{
            elements: {
              avatarBox: "w-10 h-10 border-2 border-base-300 shadow-sm hover:border-primary transition-colors"
            }
          }}
        />
      </div>
    );
  }

  // 3. État : Déconnecté
  return (
    <div className="flex items-center gap-2 md:gap-4">
      <SignInButton mode="modal">
        <button className="btn btn-ghost btn-sm gap-2 font-medium hidden sm:flex">
          <LogIn className="w-4 h-4" />
          Connexion
        </button>
      </SignInButton>

      <SignUpButton mode="modal">
        <button className="btn btn-primary btn-sm px-5 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all gap-2">
          <Zap className="w-4 h-4 fill-current" />
          Démarrer
        </button>
      </SignUpButton>
    </div>
  );
};

export default AuthButton;

