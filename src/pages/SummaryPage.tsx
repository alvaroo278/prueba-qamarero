import { useNavigate } from 'react-router-dom';
import { SummaryView } from '@/components/SummaryView';
import { useAppStore } from '@/store/appStore';
import { mockOrder } from '@/data/mockOrder';

export function SummaryPage() {
  const navigate = useNavigate();
  const { 
    selectedMethod, 
    people, 
    assignments, 
    numberOfPeople 
  } = useAppStore();

  const handleBack = () => {
    if (selectedMethod === 'individual') {
      navigate('/split-individual');
    } else if (selectedMethod === 'equal') {
      navigate('/split-equal');
    } else {
      navigate('/method-selector');
    }
  };

  if (!selectedMethod) {
    navigate('/method-selector');
    return null;
  }

  return (
    <SummaryView
      order={mockOrder}
      method={selectedMethod}
      people={selectedMethod === 'individual' ? people : undefined}
      assignments={selectedMethod === 'individual' ? assignments : undefined}
      numberOfPeople={selectedMethod === 'equal' ? numberOfPeople : undefined}
      onBack={handleBack}
      onComplete={() => navigate('/complete')}
    />
  );
}

