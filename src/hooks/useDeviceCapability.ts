import { useEffect, useState } from 'react';

interface DeviceCapability {
  useLiteMode: boolean;
  prefersReducedMotion: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Automatically selects the lightweight CSS-animated hero when:
 * - prefers-reduced-motion is enabled
 * - Save-Data mode is active (slow rural networks)
 * - Low CPU cores (<= 2) or very low device memory (<= 2 GB)
 * - WebGL is unsupported
 */
export function useDeviceCapability(): DeviceCapability {
  const [state, setState] = useState<DeviceCapability>(() => ({
    useLiteMode: true,
    prefersReducedMotion: false,
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = Boolean(motionQuery?.matches);

    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };

    const lowCores =
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;
    const lowMemory =
      typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
    const saveData = Boolean(nav.connection?.saveData);
    const slowNet =
      nav.connection?.effectiveType === '2g' ||
      nav.connection?.effectiveType === 'slow-2g';
    const hasWebGL = detectWebGL();

    const shouldUseLite =
      prefersReducedMotion || lowCores || lowMemory || saveData || slowNet || !hasWebGL;

    setState({
      useLiteMode: shouldUseLite,
      prefersReducedMotion,
    });

    const onChange = (e: MediaQueryListEvent) => {
      setState((prev) => ({
        ...prev,
        prefersReducedMotion: e.matches,
        useLiteMode:
          e.matches || lowCores || lowMemory || saveData || slowNet || !hasWebGL,
      }));
    };

    motionQuery?.addEventListener?.('change', onChange);
    return () => motionQuery?.removeEventListener?.('change', onChange);
  }, []);

  return state;
}
