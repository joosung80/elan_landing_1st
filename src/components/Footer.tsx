'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold gradient-text mb-2">
              ELANVITAL AI
            </h3>
            <p className="text-neutral-400">
              AI EVERYDAY, EVERYWHERE
            </p>
          </div>
          
          <div className="border-t border-neutral-800 pt-8">
            <p className="text-neutral-500 text-sm">
              © {currentYear || 2024} ELANVITAL AI. All rights reserved.
            </p>
            <p className="text-neutral-600 text-xs mt-2">
              Designed with innovation and built for the future.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
} 