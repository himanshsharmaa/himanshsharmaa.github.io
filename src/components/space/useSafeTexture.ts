import { useEffect, useState } from 'react';
import * as THREE from 'three';

interface SafeTextureOptions {
  srgb?: boolean;
  wrapClamp?: boolean;
}

/**
 * Loads a Three.js texture asynchronously without React Suspense traps and verifies
 * decoded image dimensions exceed 16x16px before activating. Returns null when
 * loading fails or is still pending so procedural shader fallbacks stay active.
 */
export function useSafeTexture(
  url: string,
  options: SafeTextureOptions = {}
): THREE.Texture | null {
  const { srgb = true, wrapClamp = false } = options;
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      url,
      (loaded) => {
        const img = loaded.image as { width?: number; height?: number; naturalWidth?: number; naturalHeight?: number } | undefined;
        const w = img?.naturalWidth ?? img?.width ?? 0;
        const h = img?.naturalHeight ?? img?.height ?? 0;

        if (cancelled || w <= 16 || h <= 16) {
          loaded.dispose();
          if (!cancelled) setTexture(null);
          return;
        }

        loaded.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        loaded.wrapS = wrapClamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
        loaded.wrapT = THREE.ClampToEdgeWrapping;
        loaded.anisotropy = 4;
        loaded.needsUpdate = true;

        activeTexture = loaded;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (!cancelled) setTexture(null);
      }
    );

    return () => {
      cancelled = true;
      if (activeTexture) {
        activeTexture.dispose();
      }
    };
  }, [url, srgb, wrapClamp]);

  return texture;
}
