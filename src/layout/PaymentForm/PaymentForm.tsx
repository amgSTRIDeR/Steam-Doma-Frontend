import { useState, useLayoutEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Form from '../../components/Form/Form';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

type SignificantCharFilter = (char: string) => boolean;

const isDigit: SignificantCharFilter = (char) => /\d/.test(char);

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

function restoreCursorPosition(
  prevValue: string,
  prevCursor: number | null,
  nextValue: string,
  isSignificant: SignificantCharFilter = isDigit,
): number | null {
  if (prevCursor == null) return null;

  const significantBeforeCursor = prevValue
    .slice(0, prevCursor)
    .split('')
    .filter(isSignificant).length;

  let newCursor = 0;
  let seen = 0;
  while (newCursor < nextValue.length && seen < significantBeforeCursor) {
    if (isSignificant(nextValue[newCursor])) seen++;
    newCursor++;
  }

  const charBeforeCursor = prevValue[prevCursor - 1] ?? '';
  if (seen === significantBeforeCursor && isSignificant(charBeforeCursor)) {
    newCursor = Math.min(newCursor + 1, nextValue.length);
  }

  return newCursor;
}

export default function PaymentForm() {
  const { t } = useTranslation();

  const [cardData, setCardData] = useState({
    name: '',
    number: '',
    expiryDate: '',
    cvc: '',
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCursorRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = inputRef.current;
    const cursor = pendingCursorRef.current;

    if (el && cursor !== null) {
      el.setSelectionRange(pendingCursorRef.current, pendingCursorRef.current);

      pendingCursorRef.current = null;
    }
  }, [cardData.number]);

  const handleFieldChange =
    (field: keyof typeof cardData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;

      setCardData((prev) => ({
        ...prev,
        [field]: value,
      }));
    };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;

    const prevValue = input.value;
    const prevCursor = input.selectionStart;

    const nextValue = input.value.replace(/\D/g, '').slice(0, 16);

    const formattedValue = formatCardNumber(nextValue);

    pendingCursorRef.current = restoreCursorPosition(prevValue, prevCursor, formattedValue);

    setCardData((prev) => ({
      ...prev,
      number: nextValue,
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
        inputRef={inputRef}
        value={formatCardNumber(cardData.number)}
        className="form"
        id="payment-card"
        labelText={t('payment.cardNumber.label')}
        placeholder={t('payment.cardNumber.placeholder')}
        onChangeHandler={handleCardNumberChange}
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
