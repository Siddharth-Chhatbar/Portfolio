import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import SiteLayout from "./SiteLayout";
import PhotographyPage from "./pages/PhotographyPage";
import ProgrammingPage from "./pages/ProgrammingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Navigate to="/portfolio" replace />} />
          <Route path="/portfolio" element={<ProgrammingPage />} />
          <Route path="/photography" element={<PhotographyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
