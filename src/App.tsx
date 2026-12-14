import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import PageLayout from "@/components/layout/PageLayout";
import ScrollToTop from "@/components/layout/ScrollToTop";
import AboutPage from "@/pages/AboutPage";
import EthicsBowlPage from "@/pages/EthicsBowlPage";
import EthicsBowlRegistrationPage from "@/pages/EthicsBowlRegistrationPage";
import EthicsBowlVolunteerPage from "@/pages/EthicsBowlVolunteerPage";
import HomePage from "@/pages/HomePage";
import InitiativesPage from "@/pages/InitiativesPage";
import InterviewEpisodePage from "@/pages/InterviewEpisodePage";
import InterviewSeriesPage from "@/pages/InterviewSeriesPage";
import JoinPage from "@/pages/JoinPage";
import MagazinePage from "@/pages/MagazinePage";
import MomentsPage from "@/pages/MomentsPage";
import NjEthicsBowlPage from "@/pages/NjEthicsBowlPage";
import NotFoundPage from "@/pages/NotFoundPage";
import TelosPage from "@/pages/TelosPage";
import TeamPage from "@/pages/TeamPage";

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<PageLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/initiatives/moments" element={<MomentsPage />} />
            <Route path="/initiatives/interview-series" element={<InterviewSeriesPage />} />
            <Route
              path="/initiatives/interview-series/:episodeId"
              element={<InterviewEpisodePage />}
            />
            <Route path="/telos" element={<TelosPage />} />
            <Route path="/ethics-bowl" element={<EthicsBowlPage />} />
            <Route path="/njhseb" element={<NjEthicsBowlPage />} />
            <Route path="/journal" element={<MagazinePage />} />
            <Route path="/magazine" element={<MagazinePage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/register" element={<EthicsBowlRegistrationPage />} />
            <Route path="/volunteer" element={<EthicsBowlVolunteerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
