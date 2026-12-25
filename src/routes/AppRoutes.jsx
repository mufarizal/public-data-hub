import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import GlobalLayout from "../layouts/GlobalLayout";
import DashboardPage from "../pages/DashboardPage";
import ApplicationsPage from "../pages/ApplicationsPage";
import ScrollToTop from "./ScrollToTop";

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* Global Platform: memakai GlobalLayout (sidebar + header global) */}
        <Route element={<GlobalLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
        </Route>

        {/*
          Mini-application nanti didaftarkan di sini, di luar GlobalLayout,
          masing-masing dengan layout sendiri. Contoh:
          <Route path="/weather/*" element={<WeatherApp />} />
        */}

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
