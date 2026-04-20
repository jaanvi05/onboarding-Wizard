import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./app/hooks";
import LoginPage from "./pages/LoginPage";
import OnboardingPage from "./pages/OnboardingPage";
import HomePage from "./pages/HomePage";
import ProtectedRoute from "./components/ProtectedRoute";
import SuccessStep from "./components/steps/SuccessStep";


function App() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { completed, showSuccess } = useAppSelector((state) => state.onboarding);

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            completed ? (
              showSuccess ? <Navigate to="/success" replace /> : <Navigate to="/home" replace />
            ) : (
              <Navigate to="/onboarding" replace />
            )
          ) : (
            <LoginPage />
          )
        }
      />

      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            {completed && !showSuccess ? <Navigate to="/home" replace /> : <OnboardingPage />}
          </ProtectedRoute>
        }
      />

      <Route
        path="/home"
        element={
          <ProtectedRoute>
            {completed ? <HomePage /> : <Navigate to="/onboarding" replace />}
          </ProtectedRoute>
        }
      />

      <Route
        path="/success"
        element={
          <ProtectedRoute>
            {completed && showSuccess ? <SuccessStep /> : <Navigate to="/onboarding" replace />}
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;