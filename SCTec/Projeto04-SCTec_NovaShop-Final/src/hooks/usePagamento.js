import { useRef, useState } from 'react';
import { isRepeatedCardNumber, normalizeCardNumber } from '../utils/pagamento';

// Simula o processamento do pagamento com atraso artificial e definição da rota de destino.
export default function usePagamento() {
  const [processing, setProcessing] = useState(false);
  const processingRef = useRef(false);

  async function processPayment({ card }) {
    if (processingRef.current) return null;

    processingRef.current = true;
    setProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      const normalizedCard = normalizeCardNumber(card);
      return isRepeatedCardNumber(normalizedCard) ? '/falha' : '/sucesso';
    } finally {
      processingRef.current = false;
      setProcessing(false);
    }
  }

  return { processing, processPayment };
}