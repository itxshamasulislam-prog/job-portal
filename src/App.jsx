
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import SavedJobs from "./pages/SavedJobs";
import ApplicationForm from "./pages/ApplicationForm";
import ApplicationTracking from "./pages/ApplicationTracking";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";

import { JobProvider } from "./context/JobContext";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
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
                <Route path="/apply" element={<ApplicationForm />} />

                <Route
                  path="/applications"
                  element={<ApplicationTracking />}
                />

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </JobProvider>
    </AuthProvider>
  );
};

export default App;
