import { Order, Comensal, ItemAssignment, PaymentMethod } from "@/types/order";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Wallet,
  CheckCheck,
  X,
} from "lucide-react";
import {
  calculateOrderTotal,
  formatCurrency,
  canCloseTable,
} from "@/lib/calculations";
import { IndividualSummary } from "./IndividualSummary";
import { EqualSummary } from "./EqualSummary";
import { SingleSummary } from "./SingleSummary";
import { useState, useMemo } from "react";
import { useAppStore } from "@/store/appStore";

interface SummaryViewProps {
  order: Order;
  method: PaymentMethod;
  people?: Comensal[];
  assignments?: ItemAssignment[];
  numberOfPeople?: number;
  onBack: () => void;
  onComplete: () => void;
}

export function SummaryView({
  order,
  method,
  people,
  assignments,
  numberOfPeople,
  onBack,
  onComplete,
}: SummaryViewProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const orderTotal = calculateOrderTotal(order);
  const { paidStatus, clearPaidStatus, markAllAsPaid, unmarkAllAsPaid } =
    useAppStore();

  // Calculate payment progress
  const paymentProgress = useMemo(() => {
    let total = 0;
    let paid = 0;

    if (method === "individual" && people) {
      total = people.length;
      paid = people.filter((p) => paidStatus[p.id]).length;
    } else if (method === "equal" && numberOfPeople) {
      total = numberOfPeople;
      paid = Object.keys(paidStatus).filter(
        (key) => key.startsWith("equal-person-") && paidStatus[key]
      ).length;
    } else if (method === "single") {
      total = 1;
      paid = paidStatus["single-payer"] ? 1 : 0;
    }

    return { total, paid };
  }, [method, people, numberOfPeople, paidStatus]);

  // Validar si se puede cerrar la mesa
  const validation = useMemo(() => {
    // Primero validar asignaciones (solo para método individual)
    if (method === "individual" && people && assignments) {
      const assignmentValidation = canCloseTable(order, assignments, people);
      if (!assignmentValidation.isValid) {
        return assignmentValidation;
      }
    }

    // Para método single, no requerir marcar como pagado
    if (method === "single") {
      return { isValid: true };
    }

    // Validar que todos hayan pagado (solo para equal e individual)
    if (paymentProgress.paid < paymentProgress.total) {
      const remaining = paymentProgress.total - paymentProgress.paid;
      return {
        isValid: false,
        errorMessage: `Falta marcar como pagado ${remaining} ${
          remaining === 1 ? "comensal" : "comensales"
        }. Marca todos los pagos antes de cerrar la mesa.`,
      };
    }

    return { isValid: true };
  }, [method, people, assignments, order, paymentProgress]);

  const handleCompleteClick = () => {
    if (validation.isValid) {
      setShowConfirmDialog(true);
    }
  };

  const handleConfirmClose = () => {
    setShowConfirmDialog(false);
    clearPaidStatus();
    onComplete();
  };

  const handleBack = () => {
    clearPaidStatus();
    onBack();
  };

  const handleToggleAllPaid = () => {
    const personIds: string[] = [];

    if (method === "individual" && people) {
      personIds.push(...people.map((p) => p.id));
    } else if (method === "equal" && numberOfPeople) {
      for (let i = 0; i < numberOfPeople; i++) {
        personIds.push(`equal-person-${i}`);
      }
    } else if (method === "single") {
      personIds.push("single-payer");
    }

    // Si todos están pagados, desmarcar todos; si no, marcar todos
    if (paymentProgress.paid === paymentProgress.total) {
      unmarkAllAsPaid(personIds);
    } else {
      markAllAsPaid(personIds);
    }
  };

  const renderSummaryContent = () => {
    switch (method) {
      case "individual":
        if (!people || !assignments) return null;
        return (
          <IndividualSummary
            order={order}
            people={people}
            assignments={assignments}
          />
        );
      case "equal":
        if (!numberOfPeople) return null;
        return <EqualSummary order={order} numberOfPeople={numberOfPeople} />;
      case "single":
        return <SingleSummary order={order} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl px-4 py-4 pb-24 sm:px-5 sm:py-5 sm:pb-28 md:px-6 md:py-8 md:pb-32">
        <button
          onClick={handleBack}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <div className="mb-4 sm:mb-6">
          <h1 className="mb-2 text-xl font-semibold text-foreground sm:text-2xl md:text-3xl">
            Resumen del pago
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Revisa los totales antes de cerrar la mesa
          </p>
        </div>

        <Card className="mb-4 bg-secondary p-3 sm:mb-6 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground sm:text-sm">
              Total de la cuenta
            </span>
            <span className="text-base font-bold text-foreground sm:text-lg">
              {formatCurrency(orderTotal, order.currency)}
            </span>
          </div>
          {method !== "single" && (
            <div className="flex flex-nowrap items-center justify-between gap-1.5 sm:gap-2 pt-2 border-t">
              <div className="flex flex-nowrap items-center gap-1 sm:gap-2 min-w-0">
                <Wallet className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                  Pagos:
                </span>
                <span className="text-xs sm:text-sm font-semibold text-foreground whitespace-nowrap">
                  {paymentProgress.paid}/{paymentProgress.total}
                  {paymentProgress.paid === paymentProgress.total && (
                    <span className="text-green-600 ml-1">✓</span>
                  )}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleAllPaid}
                className="h-7 px-2 text-xs sm:h-8 sm:px-3 sm:text-sm flex-shrink-0"
              >
                {paymentProgress.paid === paymentProgress.total ? (
                  <>
                    <X className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Desmarcar todos
                  </>
                ) : (
                  <>
                    <CheckCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Marcar todos
                  </>
                )}
              </Button>
            </div>
          )}
        </Card>

        {renderSummaryContent()}
      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t bg-white p-3 shadow-lg sm:p-4">
        <div className="mx-auto max-w-2xl">
          {!validation.isValid && (
            <div className="mb-3 flex items-start gap-2 rounded-lg border border-orange-200 bg-amber-50 p-2.5 text-sm text-amber-900 sm:mb-4 sm:p-3">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500 sm:h-5 sm:w-5" />
              <span className="flex-1">{validation.errorMessage}</span>
            </div>
          )}
          <Button
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleCompleteClick}
            disabled={!validation.isValid}
          >
            <CheckCircle className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            Cerrar mesa
          </Button>
        </div>
      </div>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Cerrar la mesa?</DialogTitle>
            <DialogDescription>
              Esta acción es permanente. Una vez cerrada la mesa, no podrás
              modificar la división de la cuenta. ¿Estás seguro de que deseas
              continuar?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleConfirmClose} className="bg-primary">
              Sí, cerrar mesa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
