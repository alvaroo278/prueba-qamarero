import { createBrowserRouter } from "react-router-dom";
import {
  OverviewPage,
  MethodSelectorPage,
  SplitIndividualPage,
  SplitEqualPage,
  SummaryPage,
  CompletePage,
} from "@/pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <OverviewPage />,
  },
  {
    path: "/method-selector",
    element: <MethodSelectorPage />,
  },
  {
    path: "/split-individual",
    element: <SplitIndividualPage />,
  },
  {
    path: "/split-equal",
    element: <SplitEqualPage />,
  },
  {
    path: "/summary",
    element: <SummaryPage />,
  },
  {
    path: "/complete",
    element: <CompletePage />,
  },
]);
