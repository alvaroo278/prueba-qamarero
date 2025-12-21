import { Comensal } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface PersonSelectorProps {
  people: Comensal[];
  selectedPersonId: string;
  onPersonSelect: (personId: string) => void;
  onAddPerson: () => void;
  onRemovePerson: (personId: string) => void;
  isDesktop?: boolean;
}

export function PersonSelector({
  people,
  selectedPersonId,
  onPersonSelect,
  onAddPerson,
  onRemovePerson,
  isDesktop = false,
}: PersonSelectorProps) {
  if (isDesktop) {
    // Versión vertical para desktop
    return (
      <div className="space-y-2">
          {people.map((person) => (
            <div
              key={person.id}
              className={`group relative flex items-center justify-between rounded-lg border-2 p-3 transition-all cursor-pointer ${
                selectedPersonId === person.id
                  ? 'border-primary bg-primary/5 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => onPersonSelect(person.id)}
            >
              <span
                className={`font-medium text-sm ${
                  selectedPersonId === person.id
                    ? 'text-primary'
                    : 'text-foreground'
                }`}
              >
                {person.name}
              </span>
              {people.length > 2 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemovePerson(person.id);
                  }}
                >
                  ×
                </Button>
              )}
            </div>
          ))}
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2 text-sm"
          onClick={onAddPerson}
        >
          <Plus className="h-4 w-4" />
          Añadir comensal
        </Button>
      </div>
    );
  }

  // Versión horizontal con scroll para móvil/tablet
  return (
    <div 
      className="bg-white border-b backdrop-blur-sm"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        transition: 'box-shadow 0.2s ease-in-out',
      }}
    >
      <div className="px-4 py-3 sm:px-5 sm:py-4">
        <div 
          className="flex gap-2 pb-1 -mx-1 px-1 person-selector-scroll"
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`
            .person-selector-scroll::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {people.map((person) => (
            <div key={person.id} className="flex items-center gap-1 flex-shrink-0">
              <Badge
                variant={selectedPersonId === person.id ? 'default' : 'secondary'}
                className={`cursor-pointer px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap transition-all ${
                  selectedPersonId === person.id
                    ? 'bg-primary text-primary-foreground shadow-md scale-105'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
                onClick={() => onPersonSelect(person.id)}
              >
                {person.name}
              </Badge>
              {people.length > 2 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 w-7 p-0 sm:h-8 sm:w-8 flex-shrink-0 hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => onRemovePerson(person.id)}
                >
                  ×
                </Button>
              )}
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-xs sm:gap-2 sm:text-sm flex-shrink-0 whitespace-nowrap"
            onClick={onAddPerson}
          >
            <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Añadir comensal</span>
            <span className="sm:hidden">Añadir</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

