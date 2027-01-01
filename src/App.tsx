import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";

import { AuthProvider, useAuth } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { QueueBookingProvider } from "@/context/QueueBookingContext";
import { AppShell } from "@/components/AppShell";
import { LoginPage } from "@/pages/LoginPage";
import { HomePage } from "@/pages/HomePage";
import { OfficeCoursePage } from "@/pages/OfficeCoursePage";
import { OfficePurposePage } from "@/pages/OfficePurposePage";
import { OfficeRequirementsPage } from "@/pages/OfficeRequirementsPage";
import { OfficeSlotsPage } from "@/pages/OfficeSlotsPage";
import { OfficeTicketPage } from "@/pages/OfficeTicketPage";
import { HelpPage } from "@/pages/HelpPage";
import { RequirementsPage } from "@/pages/RequirementsPage";
import { QueueStatusPage } from "@/pages/QueueStatusPage";
import { QueueCancelPage } from "@/pages/QueueCancelPage";
import { QueueReschedulePage } from "@/pages/QueueReschedulePage";
import { MenuPage } from "@/pages/MenuPage";
import { OrdersPage } from "@/pages/OrdersPage";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function PublicLoginRoute() {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/home" replace />;
  }
  return <LoginPage />;
}

function OfficeIndexRedirect() {
  const { officeId } = useParams<{ officeId: string }>();
  return <Navigate to={`/office/${officeId}/course`} replace />;
}

export function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <QueueBookingProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<PublicLoginRoute />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                element={
                  <ProtectedRoute>
                    <AppShell />
                  </ProtectedRoute>
                }
              >
                <Route path="/home" element={<HomePage />} />
                <Route path="/office/:officeId" element={<OfficeIndexRedirect />} />
                <Route path="/office/:officeId/course" element={<OfficeCoursePage />} />
                <Route path="/office/:officeId/purpose" element={<OfficePurposePage />} />
                <Route
                  path="/office/:officeId/requirements"
                  element={<OfficeRequirementsPage />}
                />
                <Route path="/office/:officeId/slots" element={<OfficeSlotsPage />} />
                <Route path="/office/:officeId/ticket" element={<OfficeTicketPage />} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="/requirements" element={<RequirementsPage />} />
                <Route path="/queue-status" element={<QueueStatusPage />} />
                <Route
                  path="/queue-status/:code/cancel"
                  element={<QueueCancelPage />}
                />
                <Route
                  path="/queue-status/:code/reschedule"
                  element={<QueueReschedulePage />}
                />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/orders" element={<OrdersPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </QueueBookingProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
