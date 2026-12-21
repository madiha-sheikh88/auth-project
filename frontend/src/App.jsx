import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Register from "./Pages/Register.jsx";
import Login from "./Pages/Login.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import { AuthProvider, useAuth } from "./Context/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
if (loading) {
    return (
      <div className="flex justify-center items-center gap-2 py-10">
        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>

        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>

        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" />;
}


function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;