import { useNavigate } from 'react-router-dom';
import { SplitEqually } from '@/components/SplitEqually';
import { useAppStore } from '@/store/appStore';
import { mockOrder } from '@/data/mockOrder';

export function SplitEqualPage() {
  const navigate = useNavigate();
  const { 
    numberOfPeople, 
    selectedMethod,
    setNumberOfPeople 
  } = useAppStore();

  const handleContinue = (numPeople: number) => {
    setNumberOfPeople(numPeople);
    navigate('/summary');
  };

  return (
    <SplitEqually
      order={mockOrder}
      onBack={() => navigate('/method-selector')}
      onContinue={handleContinue}
      initialNumberOfPeople={selectedMethod === 'equal' ? numberOfPeople : undefined}
      onStateChange={setNumberOfPeople}
    />
  );
}

