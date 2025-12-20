import { useNavigate } from 'react-router-dom';
import { PaymentMethodSelector } from '@/components/PaymentMethodSelector';
import { useAppStore } from '@/store/appStore';
import { PaymentMethod } from '@/types/order';

export function MethodSelectorPage() {
  const navigate = useNavigate();
  const setSelectedMethod = useAppStore((state) => state.setSelectedMethod);

  const handleMethodSelect = (method: PaymentMethod) => {
    setSelectedMethod(method);

    switch (method) {
      case 'individual':
        navigate('/split-individual');
        break;
      case 'equal':
        navigate('/split-equal');
        break;
      case 'single':
        navigate('/summary');
        break;
    }
  };

  return (
    <PaymentMethodSelector
      onMethodSelect={handleMethodSelect}
      onBack={() => navigate('/')}
    />
  );
}

