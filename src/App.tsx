import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Products from "./pages/Products";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import POSTerminal from "./pages/POSTerminal";
import Inventory from "./pages/Inventory";
import Reports from "./pages/Reports";
import Employees from "./pages/Employees";
import Customers from "./pages/Customers";
import Suppliers from "./pages/Suppliers";
import ManagerDashboard from "./pages/ManagerDashboard";
import ShiftStart from "./pages/ShiftStart";
import HeldOrders from "./pages/HeldOrders";
import ShiftClose from "./pages/ShiftClose";
import AccountantDashboard from "./pages/AccountantDashboard";
import Payroll from "./pages/Payroll";
import Notifications from "./pages/Notifications";
import SalaryManagement from "./pages/SalaryManagement";
import UserAccounts from "./pages/UserAccounts";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pos" element={<POSTerminal />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/products" element={<Products />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/shift-start" element={<ShiftStart />} />
          <Route path="/held-orders" element={<HeldOrders />} />
          <Route path="/shift-close" element={<ShiftClose />} />
          <Route path="/accountant" element={<AccountantDashboard />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/user-accounts" element={<UserAccounts />} />
          <Route path="/salary" element={<SalaryManagement />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
