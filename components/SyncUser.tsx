'use client'
import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";

export default function SyncUser() {
  const { isLoaded, isSignedIn, user } = useUser();

  useEffect(() => {
    const sync = async () => {
      if (isLoaded && isSignedIn && user) {
        try {
          await fetch("/api/user/sync", {
            method: "POST",
           headers: {
              "Content-Type": "application/json", // Ajoute cette ligne !
  },
            body: JSON.stringify({
             clerkUserId : user.id,
              email: user.primaryEmailAddress?.emailAddress,
              name: `${user.firstName} ${user.lastName}`,
              imageUrl: user.imageUrl,
            }),
          });
        } catch (error) {
          console.error("Erreur de synchro manuelle:", error);
        }
      }
    };

    sync();
  }, [isLoaded, isSignedIn, user]);

  return null; // Ce composant est invisible
}