'use client';
import { useEffect } from 'react';

const ART = {
  home: () => import('@/lib/home-art'),
  reels: () => import('@/lib/reels-art'),
  edges: () => import('@/lib/pixels'),
};

// Starts a page's drawings once the page is on the screen. The files draw as soon as they load.
export function Art({ of }: { of: keyof typeof ART }) {
  useEffect(() => { ART[of]() }, [of]);
  return null;
}
