import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import SavedJobs from "./pages/SavedJobs";
import ApplicationForm from "./pages/ApplicationForm";
import ApplicationTracking from "./pages/ApplicationTracking";
import NotFound from "./pages/NotFound";

import JobProvider from "./context/JobContext";

const App = () => {
  return (
    <JobProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/saved-jobs" element={<SavedJobs />} />

              {/* Phase 4 */}
              <Route path="/apply" element={<ApplicationForm />} />

              <Route
                path="/applications"
                element={<ApplicationTracking />}
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </JobProvider>
  );
};

export default App;