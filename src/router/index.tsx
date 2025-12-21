import { createBrowserRouter } from "react-router-dom";
import {
  OverviewPage,
  MethodSelectorPage,
  GuestCountPage,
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
    path: "/guest-count",
    element: <GuestCountPage />,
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
