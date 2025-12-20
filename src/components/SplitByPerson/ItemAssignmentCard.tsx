import { useState } from "react";
import { OrderItem, ItemAssignment, Comensal } from "@/types/order";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, CheckCircle2, RotateCcw, X, Users } from "lucide-react";
import { formatCurrency } from "@/lib/calculations";
import { ShareItemDialog } from "./ShareItemDialog";

interface ItemAssignmentCardProps {
  item: OrderItem;
  currency: string;
  assignedQty: number;
  availableQty: number;
  onAdd: () => void;
  onRemove: () => void;
  assignments: ItemAssignment[];
  people: Comensal[];
  onResetItem: () => void;
  onRemoveAssignment: (personId: string) => void;
  onShareItem: (itemId: string, personIds: string[], quantity: number) => void;
}

export function ItemAssignmentCard({
  item,
  currency,
  assignedQty,
  availableQty,
  onAdd,
  onRemove,
  assignments,
  people,
  onResetItem,
  onRemoveAssignment,
  onShareItem,
}: ItemAssignmentCardProps) {
  const [showShareDialog, setShowShareDialog] = useState(false);
  const isFullyAssigned = Math.abs(availableQty) < 0.01; // Tolerancia para decimales
  const itemAssignments = assignments.filter((a) => a.itemId === item.id);
  const hasAssignments = itemAssignments.length > 0;
  const isShared = itemAssignments.length > 1;

  const handleShare = (personIds: string[], quantityPerPerson: number) => {
    onShareItem(item.id, personIds, quantityPerPerson);
    setShowShareDialog(false);
  };

  return (
    <>
      <Card
        className={`p-3 sm:p-4 transition-all ${
          isFullyAssigned ? "border-l-4 border-l-green-500" : ""
        } ${isShared && !isFullyAssigned ? "border-l-4 border-l-primary" : ""}`}
      >
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="text-sm font-medium text-foreground sm:text-base">
                {item.name}
              </div>
              {isShared && (
                <Badge
                  variant="outline"
                  className="bg-secondary text-foreground text-xs px-2 py-0.5 flex items-center gap-1"
                >
                  <Users className="h-3 w-3" />
                  <span className="hidden sm:inline">Compartido</span>
                </Badge>
              )}
              {isFullyAssigned && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-700 border-green-200 text-xs px-2 py-0.5 flex items-center gap-1"
                >
                  <CheckCircle2 className="h-3 w-3 text-green-600" />
                  <span className="hidden sm:inline">Asignado</span>
                </Badge>
              )}
              {availableQty > 0 && people.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs text-primary hover:text-primary hover:bg-accent p-1 rounded-md transition-colors"
                  onClick={() => setShowShareDialog(true)}
                >
                  <Users className="h-3 w-3 mr-1" />
                  Compartir
                </Button>
              )}
              {hasAssignments && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-xs text-destructive hover:text-destructive hover:bg-pink-50 p-1 rounded-md transition-colors"
                  onClick={onResetItem}
                >
                  <RotateCcw className="h-3 w-3 mr-1" />
                  Resetear
                </Button>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:gap-3 sm:text-sm">
              <span>{formatCurrency(item.unitPrice, currency)}</span>
              {item.notes && (
                <>
                  <span>•</span>
                  <span className="break-words">{item.notes}</span>
                </>
              )}
            </div>
            {hasAssignments && (
              <div className="mt-2 flex flex-wrap gap-1">
                {itemAssignments.map((assignment) => {
                  const person = people.find(
                    (p) => p.id === assignment.personId
                  );
                  const displayQty = Number.isInteger(assignment.quantity)
                    ? assignment.quantity
                    : assignment.quantity.toFixed(2);
                  return (
                    <Badge
                      key={`${assignment.itemId}-${assignment.personId}`}
                      variant="outline"
                      className="text-xs bg-gray-50 hover:bg-gray-100"
                    >
                      {person?.name}: {displayQty}
                      <button
                        onClick={() => onRemoveAssignment(assignment.personId)}
                        className="ml-1 hover:text-destructive transition-colors"
                        aria-label={`Eliminar asignación de ${person?.name}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 sm:gap-3">
            <Button
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0 sm:h-8 sm:w-8"
              onClick={onRemove}
              disabled={assignedQty === 0}
            >
              <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>

            <span className="min-w-[2rem] text-center text-sm font-medium sm:min-w-[3rem] sm:text-base">
              {assignedQty > 0
                ? Number.isInteger(assignedQty)
                  ? assignedQty
                  : assignedQty.toFixed(2)
                : "-"}
            </span>

            <Button
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0 sm:h-8 sm:w-8"
              onClick={onAdd}
              disabled={availableQty < 0.01}
            >
              <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Button>

            <span className="ml-1 text-xs text-muted-foreground sm:ml-2 sm:text-sm">
              / {item.qty}
            </span>
          </div>
        </div>
      </Card>

      <ShareItemDialog
        open={showShareDialog}
        onOpenChange={setShowShareDialog}
        item={item}
        people={people}
        availableQty={availableQty}
        onShare={handleShare}
      />
    </>
  );
}
