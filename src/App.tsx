import { mockOrder } from "@/data/mockOrder";
import { TableOverview } from "@/components/TableOverview";
import { PaymentMethodSelector } from "@/components/PaymentMethodSelector";
import { SplitByPerson } from "@/components/SplitByPerson";
import { SplitEqually } from "@/components/SplitEqually";
import { SummaryView } from "@/components/SummaryView";
import { CompleteScreen } from "@/components/CompleteScreen";
import { useAppNavigation } from "@/hooks/useAppNavigation";

function App() {
  const {
    currentScreen,
    appState,
    navigateToMethodSelector,
    navigateToOverview,
    handleMethodSelect,
    handleSplitByPersonComplete,
    handleSplitEquallyComplete,
    handleComplete,
    handleBackFromSummary,
    handleReset,
    updatePeopleAndAssignments,
    updateNumberOfPeople,
  } = useAppNavigation();

  const { selectedMethod, people, assignments, numberOfPeople } = appState;

  switch (currentScreen) {
    case "overview":
      return (
        <TableOverview
          order={mockOrder}
          onSplitClick={navigateToMethodSelector}
        />
      );

    case "method-selector":
      return (
        <PaymentMethodSelector
          onMethodSelect={handleMethodSelect}
          onBack={navigateToOverview}
        />
      );

    case "split-individual":
      return (
        <SplitByPerson
          order={mockOrder}
          onBack={navigateToMethodSelector}
          onContinue={handleSplitByPersonComplete}
          initialPeople={selectedMethod === "individual" ? people : undefined}
          initialAssignments={
            selectedMethod === "individual" ? assignments : undefined
          }
          onStateChange={updatePeopleAndAssignments}
        />
      );

    case "split-equal":
      return (
        <SplitEqually
          order={mockOrder}
          onBack={navigateToMethodSelector}
          onContinue={handleSplitEquallyComplete}
          initialNumberOfPeople={
            selectedMethod === "equal" ? numberOfPeople : undefined
          }
          onStateChange={updateNumberOfPeople}
        />
      );

    case "summary":
      if (!selectedMethod) return null;
      return (
        <SummaryView
          order={mockOrder}
          method={selectedMethod}
          people={selectedMethod === "individual" ? people : undefined}
          assignments={
            selectedMethod === "individual" ? assignments : undefined
          }
          numberOfPeople={
            selectedMethod === "equal" ? numberOfPeople : undefined
          }
          onBack={handleBackFromSummary}
          onComplete={handleComplete}
        />
      );

    case "complete":
      return <CompleteScreen onReset={handleReset} />;

    default:
      return null;
  }
}

export default App;
