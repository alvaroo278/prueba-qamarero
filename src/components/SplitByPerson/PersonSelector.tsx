import { Comensal } from '@/types/order';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, RotateCcw } from 'lucide-react';

interface PersonSelectorProps {
  people: Comensal[];
  selectedPersonId: string;
  onPersonSelect: (personId: string) => void;
  onAddPerson: () => void;
  onRemovePerson: (personId: string) => void;
  hasAssignments: boolean;
  onResetAll: () => void;
}

export function PersonSelector({
  people,
  selectedPersonId,
  onPersonSelect,
  onAddPerson,
  onRemovePerson,
  hasAssignments,
  onResetAll,
}: PersonSelectorProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 sm:mb-6">
      {people.map((person) => (
        <div key={person.id} className="flex items-center gap-1">
          <Badge
            variant={selectedPersonId === person.id ? 'default' : 'secondary'}
            className={`cursor-pointer px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm ${
              selectedPersonId === person.id
                ? 'bg-primary text-primary-foreground'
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
              className="h-7 w-7 p-0 sm:h-8 sm:w-8"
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
        className="gap-1.5 text-xs sm:gap-2 sm:text-sm"
        onClick={onAddPerson}
      >
        <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Añadir comensal</span>
        <span className="sm:hidden">Añadir</span>
      </Button>
      {hasAssignments && (
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 text-xs text-destructive hover:text-destructive hover:bg-pink-50 sm:text-sm rounded-md transition-colors"
          onClick={onResetAll}
        >
          <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">Resetear todo</span>
          <span className="sm:hidden">Resetear</span>
        </Button>
      )}
    </div>
  );
}

