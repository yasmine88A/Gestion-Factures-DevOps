import { ThemeProvider, CssBaseline } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { fr } from 'date-fns/locale';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { theme } from './theme/theme';
import { AuthProvider } from './contexts/AuthContext';
import { CompanyProvider } from './contexts/CompanyContext';
import { UIProvider } from './contexts/UIContext';
// Expose services in console for testing (dev)
if (import.meta.env.DEV) {
  import('./services/factureService.js').then((m) => {
    window.factureService = m;
  });
  import('./services/apiClient.js').then((api) => {
    window.apiClient = api;
    api.checkApiHealth().then(
      (h) => console.info('[API] Health OK:', h),
      (e) => console.warn('[API] Health indisponible (lancer Spring Boot + Mongo):', e.message)
    );
  });
  import('./services/userService.js').then((userApi) => {
    window.userService = userApi;
  });
}
import PrivateRoute from './routes/PrivateRoute';
import AdminRoute from './routes/AdminRoute';
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import UserDashboard from './pages/user/UserDashboard';
import ClientsList from './pages/user/ClientsList';
import InvoicesList from './pages/user/InvoicesList';
import InvoiceCreate from './pages/user/InvoiceCreate';
import InvoiceDetail from './pages/user/InvoiceDetail';
import InvoiceEdit from './pages/user/InvoiceEdit';
import RelanceCenter from './pages/user/RelanceCenter';
import ProfilePage from './pages/user/ProfilePage';
import ArchivesPage from './pages/user/ArchivesPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminArticles from './pages/admin/AdminArticles';
import AdminCategories from './pages/admin/AdminCategories';
import AdminValidation from './pages/admin/AdminValidation';
import AdminCompanies from './pages/admin/AdminCompanies';
import ErrorBoundaryRouter from './components/common/ErrorBoundaryRouter';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={fr}>
      <BrowserRouter>
        <UIProvider>
          <AuthProvider>
            <CompanyProvider>
            <CssBaseline />
            <ErrorBoundaryRouter>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<PrivateRoute />}>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<UserDashboard />} />
                    <Route path="/clients" element={<ClientsList />} />
                    <Route path="/factures" element={<InvoicesList />} />
                    <Route path="/factures/nouvelle" element={<InvoiceCreate />} />
                    <Route path="/factures/:id/modifier" element={<InvoiceEdit />} />
                    <Route path="/factures/:id" element={<InvoiceDetail />} />
                    <Route path="/relance" element={<RelanceCenter />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/archives" element={<ArchivesPage />} />
                  </Route>
                  <Route path="/admin" element={<AdminRoute />}>
                    <Route element={<Layout />}>
                      <Route index element={<AdminDashboard />} />
                      <Route path="articles" element={<AdminArticles />} />
                      <Route path="categories" element={<AdminCategories />} />
                      <Route path="validation" element={<AdminValidation />} />
                      <Route path="companies" element={<AdminCompanies />} />
                    </Route>
                  </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </ErrorBoundaryRouter>
            </CompanyProvider>
          </AuthProvider>
        </UIProvider>
      </BrowserRouter>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;