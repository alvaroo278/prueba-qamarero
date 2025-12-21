import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '@/components/ui/page-container';
import { PageHeader } from '@/components/ui/page-header';
import { FixedFooter } from '@/components/ui/fixed-footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAppStore } from '@/store/appStore';
import { Comensal } from '@/types/order';
import { Users, Minus, Plus } from 'lucide-react';

export function GuestCountPage() {
  const navigate = useNavigate();
  const { setPeople } = useAppStore();
  const [guestCount, setGuestCount] = useState(2);

  const handleDecrease = () => {
    if (guestCount > 2) {
      setGuestCount(guestCount - 1);
    }
  };

  const handleIncrease = () => {
    if (guestCount < 20) {
      setGuestCount(guestCount + 1);
    }
  };

  const handleContinue = () => {
    // Crear automáticamente los comensales
    const newPeople: Comensal[] = Array.from({ length: guestCount }, (_, i) => ({
      id: String(i + 1),
      name: `Comensal ${i + 1}`,
    }));
    
    setPeople(newPeople);
    navigate('/split-individual');
  };

  const quickSelectNumbers = [2, 4, 6, 8];

  return (
    <PageContainer>
      <PageHeader
        title="División individual"
        description="¿Cuántos comensales son?"
        onBack={() => navigate('/method-selector')}
      />

      <div className="space-y-8 px-4 pb-32">
        {/* Selector principal grande */}
        <Card className="p-8">
          <div className="flex flex-col items-center space-y-6">
            <div className="flex items-center justify-center space-x-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDecrease}
                disabled={guestCount <= 2}
                className="h-14 w-14 rounded-full border-2 hover:border-[#FF592F] hover:text-[#FF592F] disabled:opacity-30"
              >
                <Minus className="h-6 w-6" />
              </Button>

              <div className="flex flex-col items-center">
                <div className="text-6xl font-bold text-[#FF592F]">
                  {guestCount}
                </div>
                <div className="text-sm text-[#757575]">
                  {guestCount === 1 ? 'comensal' : 'comensales'}
                </div>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={handleIncrease}
                disabled={guestCount >= 20}
                className="h-14 w-14 rounded-full border-2 hover:border-[#FF592F] hover:text-[#FF592F] disabled:opacity-30"
              >
                <Plus className="h-6 w-6" />
              </Button>
            </div>

            <div className="text-center text-sm text-[#757575]">
              Mínimo 2 comensales • Máximo 20
            </div>
          </div>
        </Card>

        {/* Selección rápida */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-[#757575]">
            Selección rápida
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {quickSelectNumbers.map((num) => (
              <Button
                key={num}
                variant={guestCount === num ? 'default' : 'outline'}
                onClick={() => setGuestCount(num)}
                className={`h-16 text-lg font-semibold ${
                  guestCount === num
                    ? 'bg-[#FF592F] text-white hover:bg-[#E64A26]'
                    : 'border-2 hover:border-[#FF592F] hover:text-[#FF592F]'
                }`}
              >
                {num}
              </Button>
            ))}
          </div>
        </div>

        {/* Info adicional */}
        <Card className="bg-[#FAFAFA] border-[#E0E0E0] p-4">
          <div className="flex space-x-3">
            <div className="rounded-full bg-[#FFF5F3] p-2 h-fit">
              <Users className="h-4 w-4 text-[#FF592F]" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#212121]">
                Asignación personalizada
              </p>
              <p className="text-sm text-[#757575]">
                En la siguiente pantalla podrás asignar items específicos a cada comensal y editar sus nombres.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <FixedFooter>
        <Button
          onClick={handleContinue}
          size="lg"
          className="w-full bg-[#FF592F] hover:bg-[#E64A26] text-white"
        >
          Continuar con {guestCount} {guestCount === 1 ? 'comensal' : 'comensales'}
        </Button>
      </FixedFooter>
    </PageContainer>
  );
}

