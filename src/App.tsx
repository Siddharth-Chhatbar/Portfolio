import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import ProgrammingPage from "./pages/ProgrammingPage";
import SiteLayout from "./SiteLayout";

const PhotographyPage = lazy(() => import("./pages/PhotographyPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Navigate to="/portfolio" replace />} />
            <Route path="/portfolio" element={<ProgrammingPage />} />
            <Route path="/photography" element={<PhotographyPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
