import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ReportsProvider } from "./context/ReportsContext";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { AuthPage } from "./pages/AuthPage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { HomePage } from "./pages/HomePage";
import { ItemDetailsPage } from "./pages/ItemDetailsPage";
import { MyReportsPage } from "./pages/MyReportsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReportItemPage } from "./pages/ReportItemPage";
import "./App.css";

function SiteLayout() {
  return (
    <>
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function ProtectedRoute() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

function NotFoundPage() {
  return (
    <section className="empty-state page-empty">
      <span className="empty-icon">⌕</span>
      <h1>We couldn't find that page</h1>
      <p>It may have moved, or the link may be incorrect.</p>
      <a className="button button-primary" href="/">Back to home</a>
    </section>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/items/:itemId" element={<ItemDetailsPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/report" element={<ReportItemPage />} />
          <Route path="/my-reports" element={<MyReportsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ReportsProvider>
          <AppRoutes />
        </ReportsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
