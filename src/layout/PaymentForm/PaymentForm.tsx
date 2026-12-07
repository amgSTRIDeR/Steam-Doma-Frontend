import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Form from '../../components/Form/Form';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

export default function PaymentForm() {
  const { t } = useTranslation();

  const [cardData, setCardData] = useState({
    name: '',
    number: '',
    expiryDate: '',
    cvc: '',
  });

  const handleFieldChange =
    (field: keyof typeof cardData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      let { value } = e.target;

      if (field === 'number') {
        value = value.replace(/\D/g, '').slice(0, 16);
      }

      setCardData((prev) => ({
        ...prev,
        [field]: value,
      }));
    };

  return (
    <Form aria-label="payment-form">
      <p className="form__title">{t('payment.subtitle')}</p>

      <Input
        value={cardData.name}
        className="form"
        id="payment-name"
        labelText={t('payment.cardholderName.label')}
        placeholder={t('payment.cardholderName.placeholder')}
        onChangeHandler={handleFieldChange('name')}
      />
      <Input
        value={formatCardNumber(cardData.number)}
        className="form"
        id="payment-card"
        labelText={t('payment.cardNumber.label')}
        placeholder={t('payment.cardNumber.placeholder')}
        onChangeHandler={handleFieldChange('number')}
        maxLength={19}
      />
      <div className="form__row">
        <Input
          value={cardData.expiryDate}
          className="form"
          id="payment-expiry"
          labelText={t('payment.expiryDate.label')}
          placeholder={t('payment.expiryDate.placeholder')}
          onChangeHandler={handleFieldChange('expiryDate')}
        />
        <Input
          value={cardData.cvc}
          className="form"
          id="payment-cvc"
          labelText={t('payment.cvc.label')}
          placeholder={t('payment.cvc.placeholder')}
          onChangeHandler={handleFieldChange('cvc')}
        />
      </div>

      <Button variant="primary" type="submit">
        {t('payment.submitButton')}
      </Button>
      <p className="form__disclaimer">{t('payment.formDisclaimer')}</p>
      <div className="form__footer">{t('payment.footerDisclaimer')}</div>
    </Form>
  );
}
