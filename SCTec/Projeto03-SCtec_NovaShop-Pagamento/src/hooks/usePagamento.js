import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isRepeatedCardNumber, normalizeCardNumber } from '../utils/pagamento';

export default function usePagamento() {
  const [processing, setProcessing] = useState(false);
  const processingRef = useRef(false);
  const navigate = useNavigate();

  async function processPayment({ card }) {
    if (processingRef.current) return;

    processingRef.current = true;
    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 900));

    const normalizedCard = normalizeCardNumber(card);
    navigate(isRepeatedCardNumber(normalizedCard) ? '/falha' : '/sucesso');
  }

  return { processing, processPayment };
}