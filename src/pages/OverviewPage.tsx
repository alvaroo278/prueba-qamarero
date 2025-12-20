import { useNavigate } from "react-router-dom";
import { TableOverview } from "@/components/TableOverview";
import { mockOrder } from "@/data/mockOrder";

export function OverviewPage() {
  const navigate = useNavigate();

  return (
    <TableOverview
      order={mockOrder}
      onSplitClick={() => navigate("/method-selector")}
    />
  );
}
