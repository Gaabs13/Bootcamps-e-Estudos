import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import ResumoCompra from '../components/ResumoCompra';
import Rodape from '../components/Rodape';
import produtos from '../data/produtos';
import usePagamento from '../hooks/usePagamento';
import { normalizeCardNumber } from '../utils/pagamento';

const paymentSchema = z.object({
  holder: z.string().trim().min(1, 'Informe o nome do titular.'),
  card: z.string()
    .transform(normalizeCardNumber)
    .refine((value) => /^\d{16}$/.test(value), 'O cartão deve possuir 16 dígitos.'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, 'Informe uma validade válida no formato MM/AA.'),
  cvv: z.string().regex(/^\d{3}$/, 'O CVV deve possuir 3 dígitos.'),
});

function PaymentField({ name, label, register, error, ...inputProps }) {
  return (
    <div className="field-group">
      <label htmlFor={name}>{label}</label>
      <input id={name} {...register(name)} {...inputProps} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <p className="field-error" id={`${name}-error`} role="alert">{error.message}</p>}
    </div>
  );
}

function Pagamento() {
  const { processing, processPayment } = usePagamento();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(paymentSchema),
    mode: 'onBlur',
  });

  function handlePaymentSubmit(data) {
    processPayment(data);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Nova Shop, início">
          <img src="/src/assets/img/react.png" alt="" />
          <span>nova<span>shop</span></span>
        </Link>
        <span className="secure-label"><span aria-hidden="true">●</span> Checkout seguro</span>
      </header>

      <main className="checkout-layout">
        <section className="checkout-panel" aria-labelledby="payment-title">
          <p className="section-label">PAGAMENTO</p>
          <h1 id="payment-title">Dados do cartão</h1>
          <p className="intro">Preencha os dados fictícios para concluir sua compra.</p>
          <form className="payment-form" onSubmit={handleSubmit(handlePaymentSubmit)} noValidate>
            <PaymentField name="holder" label="Titular do cartão" register={register} error={errors.holder} placeholder="Nome completo" autoComplete="cc-name" disabled={processing} />
            <PaymentField name="card" label="Número do cartão" register={register} error={errors.card} placeholder="1234 5678 9012 3456" type="text" inputMode="numeric" pattern="[0-9 -]*" autoComplete="cc-number" disabled={processing} />
            <div className="form-row">
              <PaymentField name="expiry" label="Validade" register={register} error={errors.expiry} placeholder="MM/AA" inputMode="numeric" autoComplete="cc-exp" disabled={processing} />
              <PaymentField name="cvv" label="CVV" register={register} error={errors.cvv} placeholder="123" inputMode="numeric" autoComplete="cc-csc" disabled={processing} />
            </div>
            <button className="primary-button" type="submit" disabled={processing}>
              {processing ? 'Processando compra...' : 'Pagar agora'}
            </button>
          </form>
          <Link className="back-link" to="/">← Voltar ao carrinho</Link>
        </section>
        <ResumoCompra products={produtos} />
      </main>

      <Rodape />
    </div>
  );
}

export default Pagamento;
