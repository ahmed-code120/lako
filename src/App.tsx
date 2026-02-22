import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MarketingLayout } from '@/components/marketing/MarketingLayout';
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import ClientProjectOS from '@/pages/dashboard/client/ProjectOS';
import AdminOverview from '@/pages/dashboard/admin/Overview';
import AdminProjects from '@/pages/dashboard/admin/Projects';
import ContactPage from '@/pages/ContactPage';
import WelcomePage from '@/pages/WelcomePage';
import ThankYouPage from '@/pages/ThankYouPage';
import StorePage from '@/pages/StorePage';
import CheckoutPage from '@/pages/CheckoutPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Marketing Routes */}
          <Route element={<MarketingLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/welcome" element={<WelcomePage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="/store" element={<StorePage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Route>
          
          {/* Auth Routes */}
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard/client" replace />} />
            
            {/* Admin Routes */}
            <Route path="admin" element={<AdminOverview />} />
            <Route path="admin/clients" element={<div>Clients CRM</div>} />
            <Route path="admin/projects" element={<AdminProjects />} />
            
            {/* Client Routes */}
            <Route path="client" element={<ClientProjectOS />} />
            <Route path="client/messages" element={<div>Client Messages</div>} />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
