import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BACKEND_READY_EVENT, BACKEND_WAKING_EVENT } from '../../config/health';
import Modal from '../Modal/Modal';

export default function BackendWakeup() {
  const { t } = useTranslation();
  const [waking, setWaking] = useState(false);

  useEffect(() => {
    const handleWaking = () => setWaking(true);
    const handleReady = () => setWaking(false);

    window.addEventListener(BACKEND_WAKING_EVENT, handleWaking);
    window.addEventListener(BACKEND_READY_EVENT, handleReady);

    return () => {
      window.removeEventListener(BACKEND_WAKING_EVENT, handleWaking);
      window.removeEventListener(BACKEND_READY_EVENT, handleReady);
    };
  }, []);

  if (!waking) {
    return null;
  }

  return (
    <Modal
      open
      onClose={() => undefined}
      title={t('backendWakeup.title')}
      closeLabel=""
      closeable={false}
      className="backend-wakeup"
      bodyClassName="backend-wakeup__body"
    >
      <div role="status" aria-live="polite" aria-atomic="true">
        <div className="backend-wakeup__spinner" aria-hidden="true" />
        <p>{t('backendWakeup.description')}</p>
        <p className="backend-wakeup__hint">{t('backendWakeup.hint')}</p>
      </div>
    </Modal>
  );
}
