import { useEffect, useRef } from 'react';

export function useOnceEffect(effect: React.EffectCallback) {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      return effect();
    }
  }, [effect]);
}
