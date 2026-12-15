import { useTranslation } from 'react-i18next';
import DemoPage from '../../components/DemoPage/DemoPage';

export default function Settings() {
  const { t } = useTranslation();

  return <DemoPage title={t('settingsPage.title')} notice={t('settingsPage.demoNotice')} />;
}
