// components/resume/SendEmailButton.tsx
'use client';

import React, { useState } from 'react';
import { Mail, Loader2, Check } from 'lucide-react';

interface SendEmailButtonProps {
  resumeId: string;
  userEmail?: string;
  className?: string;
  variant?: 'primary' | 'outline';
}

export const SendEmailButton: React.FC<SendEmailButtonProps> = ({
  resumeId,
  userEmail,
  className = '',
  variant = 'outline',
}) => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSendEmail = async () => {
    setIsSending(true);

    try {
      const response = await fetch(`/api/resumes/${resumeId}/send-email`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'envoi');
      }

      const data = await response.json();

      // Marquer comme envoyé
      setIsSent(true);

      // Toast de succès
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-end z-50';
      toast.innerHTML = `
        <div class="alert alert-success shadow-lg">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 class="font-bold">Email envoyé !</h3>
              <div class="text-xs">Consultez votre boîte mail ${userEmail ? `(${userEmail})` : ''}</div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 5000);

      // Réinitialiser après 3 secondes
      setTimeout(() => setIsSent(false), 3000);
    } catch (error) {
      console.error('Error sending email:', error);
      
      // Toast d'erreur
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-end z-50';
      toast.innerHTML = `
        <div class="alert alert-error shadow-lg">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Erreur lors de l'envoi de l'email</span>
          </div>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 5000);
    } finally {
      setIsSending(false);
    }
  };

  const buttonClass = variant === 'primary' 
    ? 'btn btn-primary' 
    : 'btn btn-outline';

  return (
    <button
      onClick={handleSendEmail}
      disabled={isSending || isSent}
      className={`${buttonClass} btn-sm gap-2 ${className}`}
    >
      {isSending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="hidden sm:inline">Envoi en cours...</span>
        </>
      ) : isSent ? (
        <>
          <Check className="w-4 h-4" />
          <span className="hidden sm:inline">Envoyé ✓</span>
        </>
      ) : (
        <>
          <Mail className="w-4 h-4" />
          <span className="hidden sm:inline">Envoyer par email</span>
        </>
      )}
    </button>
  );
};