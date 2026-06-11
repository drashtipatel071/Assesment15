import { Suspense } from "react";
import AppRoutes from "./routes/AppRoutes";
import { DashboardProvider }
from "./context/DashboardContext";

function App() {
  return (
    <DashboardProvider>
      <Suspense
        fallback={
          <div className="p-10">
            Loading...
          </div>
        }
      >
        <AppRoutes />
      </Suspense>
    </DashboardProvider>
  );
}

export default App;