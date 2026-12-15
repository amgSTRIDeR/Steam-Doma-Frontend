import { useTranslation } from 'react-i18next';
import DemoPage from '../../components/DemoPage/DemoPage';

export default function Profile() {
  const { t } = useTranslation();

  return <DemoPage title={t('profile.title')} notice={t('profile.demoNotice')} />;
}
