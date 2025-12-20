import { useCallback } from 'react';
import { PaymentMethod, Comensal, ItemAssignment } from '@/types/order';
import { useLocalStorage } from './useLocalStorage';

type Screen =
  | 'overview'
  | 'method-selector'
  | 'split-individual'
  | 'split-equal'
  | 'summary'
  | 'complete';

interface AppState {
  selectedMethod: PaymentMethod | null;
  people: Comensal[];
  assignments: ItemAssignment[];
  numberOfPeople: number;
}

const STORAGE_KEY = 'qamarero-app-state';
const SCREEN_STORAGE_KEY = 'qamarero-current-screen';

const defaultAppState: AppState = {
  selectedMethod: null,
  people: [],
  assignments: [],
  numberOfPeople: 0,
};

export function useAppNavigation() {
  // Persistir estado de la aplicación
  const [appState, setAppState, clearAppState] = useLocalStorage<AppState>(
    STORAGE_KEY,
    defaultAppState
  );

  // Persistir pantalla actual
  const [currentScreen, setCurrentScreen, clearScreen] = useLocalStorage<Screen>(
    SCREEN_STORAGE_KEY,
    'overview'
  );

  // Sincronizar setAppState para que también actualice localStorage automáticamente
  const updateAppState = useCallback(
    (updater: AppState | ((prev: AppState) => AppState)) => {
      setAppState(updater);
    },
    [setAppState]
  );

  // Sincronizar setCurrentScreen para que también actualice localStorage automáticamente
  const updateCurrentScreen = useCallback(
    (screen: Screen | ((prev: Screen) => Screen)) => {
      setCurrentScreen(screen);
    },
    [setCurrentScreen]
  );

  const navigateToMethodSelector = useCallback(() => {
    updateCurrentScreen('method-selector');
  }, [updateCurrentScreen]);

  const navigateToOverview = useCallback(() => {
    updateCurrentScreen('overview');
  }, [updateCurrentScreen]);

  const handleMethodSelect = useCallback(
    (method: PaymentMethod) => {
      updateAppState((prev) => ({ ...prev, selectedMethod: method }));

      switch (method) {
        case 'individual':
          updateCurrentScreen('split-individual');
          break;
        case 'equal':
          updateCurrentScreen('split-equal');
          break;
        case 'single':
          updateCurrentScreen('summary');
          break;
      }
    },
    [updateAppState, updateCurrentScreen]
  );

  const handleSplitByPersonComplete = useCallback(
    (people: Comensal[], assignments: ItemAssignment[]) => {
      updateAppState((prev) => ({ ...prev, people, assignments }));
      updateCurrentScreen('summary');
    },
    [updateAppState, updateCurrentScreen]
  );

  const handleSplitEquallyComplete = useCallback(
    (numPeople: number) => {
      updateAppState((prev) => ({ ...prev, numberOfPeople: numPeople }));
      updateCurrentScreen('summary');
    },
    [updateAppState, updateCurrentScreen]
  );

  const handleComplete = useCallback(() => {
    updateCurrentScreen('complete');
  }, [updateCurrentScreen]);

  const handleBackFromSummary = useCallback(() => {
    const { selectedMethod } = appState;

    if (selectedMethod === 'individual') {
      updateCurrentScreen('split-individual');
    } else if (selectedMethod === 'equal') {
      updateCurrentScreen('split-equal');
    } else {
      updateCurrentScreen('method-selector');
    }
  }, [appState, updateCurrentScreen]);

  const handleReset = useCallback(() => {
    // Limpiar tanto el estado como localStorage
    clearScreen();
    clearAppState();
    // Asegurar que el estado se restablezca inmediatamente
    updateCurrentScreen('overview');
    updateAppState(defaultAppState);
  }, [clearScreen, clearAppState, updateCurrentScreen, updateAppState]);

  // Funciones para actualizar estado parcial en tiempo real
  const updatePeople = useCallback(
    (people: Comensal[]) => {
      updateAppState((prev) => ({ ...prev, people }));
    },
    [updateAppState]
  );

  const updateAssignments = useCallback(
    (assignments: ItemAssignment[]) => {
      updateAppState((prev) => ({ ...prev, assignments }));
    },
    [updateAppState]
  );

  const updatePeopleAndAssignments = useCallback(
    (people: Comensal[], assignments: ItemAssignment[]) => {
      updateAppState((prev) => ({ ...prev, people, assignments }));
    },
    [updateAppState]
  );

  const updateNumberOfPeople = useCallback(
    (numberOfPeople: number) => {
      updateAppState((prev) => ({ ...prev, numberOfPeople }));
    },
    [updateAppState]
  );

  return {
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
    // Funciones para actualización en tiempo real
    updatePeople,
    updateAssignments,
    updatePeopleAndAssignments,
    updateNumberOfPeople,
  };
}

