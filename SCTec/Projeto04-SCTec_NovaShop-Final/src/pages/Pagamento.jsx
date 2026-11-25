import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@mui/material/Button';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import ResumoCompra from '../components/ResumoCompra';
import { useCarrinho } from '../contexts/CarrinhoContext';
import { useIdioma } from '../contexts/IdiomaContext';
import usePagamento from '../hooks/usePagamento';
import { normalizeCardNumber } from '../utils/pagamento';

function PaymentField({ name, label, register, error, ...inputProps }) {
  return (
    <div className="field-group">
      <label htmlFor={name}>{label}</label>
      <input id={name} {...register(name)} {...inputProps} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <p className="field-error" id={`${name}-error`} role="alert">{error.message}</p>}
    </div>
  );
}

// Tela de checkout com validação de cartão e envio do pedido fictício para sucesso/erro.
function Pagamento() {
  const { processing, processPayment } = usePagamento();
  const { itens, valorTotal } = useCarrinho();
  const { idioma, t } = useIdioma();
  const navigate = useNavigate();
  const paymentSchema = useMemo(() => z.object({
    holder: z.string().trim().min(1, t('holderRequired')),
    card: z.string()
      .transform(normalizeCardNumber)
      .refine((value) => /^\d{16}$/.test(value), t('cardInvalid')),
    expiry: z.string().regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, t('expiryInvalid')),
    cvv: z.string().regex(/^\d{3}$/, t('cvvInvalid')),
  }), [t]);
  const { register, handleSubmit, trigger, formState: { errors, isSubmitted } } = useForm({
    resolver: zodResolver(paymentSchema),
    mode: 'onBlur',
  });

  useEffect(() => {
    if (isSubmitted) trigger();
  }, [idioma, isSubmitted, trigger]);

  async function handlePaymentSubmit(data) {
    const destination = await processPayment(data);
    if (!destination) return;
    navigate(destination);
  }

  return (
    <main className="checkout-layout">
      <section className="checkout-panel" aria-labelledby="payment-title">
        <p className="section-label">{t('paymentEyebrow')}</p>
        <h1 id="payment-title">{t('paymentTitle')}</h1>
        <p className="intro">{t('paymentDescription')}</p>
        <form className="payment-form" onSubmit={handleSubmit(handlePaymentSubmit)} noValidate aria-busy={processing}>
          <PaymentField name="holder" label={t('cardHolder')} register={register} error={errors.holder} placeholder={t('holderPlaceholder')} autoComplete="cc-name" disabled={processing} />
          <PaymentField name="card" label={t('cardNumber')} register={register} error={errors.card} placeholder={t('cardPlaceholder')} type="text" inputMode="numeric" pattern="[0-9 -]*" autoComplete="cc-number" disabled={processing} />
          <div className="form-row">
            <PaymentField name="expiry" label={t('expiry')} register={register} error={errors.expiry} placeholder={t('expiryPlaceholder')} inputMode="numeric" autoComplete="cc-exp" disabled={processing} />
            <PaymentField name="cvv" label={t('cvv')} register={register} error={errors.cvv} placeholder="123" inputMode="numeric" autoComplete="cc-csc" disabled={processing} />
          </div>
          <Button
            className="primary-button"
            type="submit"
            variant="contained"
            disabled={processing}
            sx={{
              color: '#000',
              backgroundColor: 'var(--color-accent)',
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': { backgroundColor: '#53ffe0', transform: 'translateY(-1px)', boxShadow: 'none' },
              '&:focus-visible': { outline: '3px solid var(--color-accent)', outlineOffset: 4 },
              '&.Mui-disabled': { opacity: 0.65, cursor: 'wait' },
            }}
          >
            {processing ? t('processing') : t('payNow')}
          </Button>
        </form>
        <Link className="back-link" to="/carrinho">{t('backCart')}</Link>
      </section>
      <ResumoCompra products={itens} total={valorTotal} />
    </main>
  );
}

export default Pagamento;
