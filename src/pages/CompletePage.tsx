import { useNavigate } from 'react-router-dom';
import { CompleteScreen } from '@/components/CompleteScreen';
import { useAppStore } from '@/store/appStore';

export function CompletePage() {
  const navigate = useNavigate();
  const reset = useAppStore((state) => state.reset);

  const handleReset = () => {
    reset();
    navigate('/');
  };

  return <CompleteScreen onReset={handleReset} />;
}

