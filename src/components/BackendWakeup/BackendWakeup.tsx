import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import {
  BACKEND_READY_EVENT,
  BACKEND_WAKING_EVENT,
  getBackendWakeupState,
  subscribeToBackendWakeup,
} from '../../config/health';

export const BACKEND_WAKEUP_MIN_VISIBLE_MS = 3000;

function pageUsesBackend(pathname: string): boolean {
  return pathname === '/home' || pathname === '/catalog' || pathname.startsWith('/game/');
}

export default function BackendWakeup() {
  const { t } = useTranslation();
  const location = useLocation();
  const [waking, setWaking] = useState(() => getBackendWakeupState() === 'waking');
  const locationRef = useRef(location.pathname);
  const shownAtRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    locationRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    const clearHideTimer = () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const show = () => {
      if (!pageUsesBackend(locationRef.current)) return;
      if (shownAtRef.current !== null) return;
      shownAtRef.current = Date.now();
      clearHideTimer();
      setWaking(true);
    };
    const hide = () => {
      if (shownAtRef.current === null) return;

      const remainingMs = BACKEND_WAKEUP_MIN_VISIBLE_MS - (Date.now() - shownAtRef.current);
      clearHideTimer();

      if (remainingMs <= 0) {
        shownAtRef.current = null;
        setWaking(false);
        return;
      }

      hideTimerRef.current = window.setTimeout(() => {
        shownAtRef.current = null;
        hideTimerRef.current = null;
        setWaking(false);
      }, remainingMs);
    };
    window.addEventListener(BACKEND_WAKING_EVENT, show);
    window.addEventListener(BACKEND_READY_EVENT, hide);
    const unsubscribe = subscribeToBackendWakeup((state) => {
      if (state === 'waking') show();
      if (state === 'ready') hide();
    });

    return () => {
      unsubscribe();
      clearHideTimer();
      window.removeEventListener(BACKEND_WAKING_EVENT, show);
      window.removeEventListener(BACKEND_READY_EVENT, hide);
    };
  }, []);

  if (!waking || !pageUsesBackend(location.pathname)) {
    return null;
  }

  return (
    <div className="backend-wakeup" role="status" aria-live="polite" aria-atomic="true">
      <div className="backend-wakeup__spinner" aria-hidden="true" />
      <div className="backend-wakeup__content">
        <h2>{t('backendWakeup.title')}</h2>
        <p>{t('backendWakeup.description')}</p>
      </div>
    </div>
  );
}
