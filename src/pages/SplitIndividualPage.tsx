import { useNavigate } from 'react-router-dom';
import { SplitByPerson } from '@/components/SplitByPerson';
import { useAppStore } from '@/store/appStore';
import { mockOrder } from '@/data/mockOrder';
import { Comensal, ItemAssignment } from '@/types/order';

export function SplitIndividualPage() {
  const navigate = useNavigate();
  const { 
    people, 
    assignments, 
    selectedMethod,
    setPeopleAndAssignments 
  } = useAppStore();

  const handleContinue = (people: Comensal[], assignments: ItemAssignment[]) => {
    setPeopleAndAssignments(people, assignments);
    navigate('/summary');
  };

  return (
    <SplitByPerson
      order={mockOrder}
      onBack={() => navigate('/method-selector')}
      onContinue={handleContinue}
      initialPeople={selectedMethod === 'individual' ? people : undefined}
      initialAssignments={selectedMethod === 'individual' ? assignments : undefined}
      onStateChange={setPeopleAndAssignments}
    />
  );
}

