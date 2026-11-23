import { Link, Route, Routes } from "react-router-dom";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import { TripSelectionProvider } from "./contexts/TripSelectionContext.jsx";
import DestinationDetailPage from "./pages/DestinationDetailPage.jsx";
import DestinationsPage from "./pages/DestinationsPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import MyTripPage from "./pages/MyTripPage.jsx";

export default function App() {
  return (
    <TripSelectionProvider>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinos" element={<DestinationsPage />} />
        <Route path="/destinos/:id" element={<DestinationDetailPage />} />
        <Route path="/mi-viaje" element={<MyTripPage />} />
        <Route
          path="*"
          element={
            <main className="page-main not-found">
              <h1>Página no encontrada</h1>
              <Link to="/">Volver al inicio ↗</Link>
            </main>
          }
        />
      </Routes>
      <SiteFooter />
    </TripSelectionProvider>
  );
}
