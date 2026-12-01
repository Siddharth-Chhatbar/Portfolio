import { BrowserRouter, Route, Routes } from "react-router";
// import HomePage from "./pages/HomePage";
import ProgrammingPage from "./pages/ProgrammingPage";
// import PhotographyPage from "./pages/PhotographyPage";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Routes>
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/" element={<ProgrammingPage />} />
        {/* <Route path="/photography" element={<PhotographyPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
