import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { SignIn, SignUp } from "@clerk/clerk-react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AuthTokenBridge from "./components/AuthTokenBridge";
import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";
import Analytics from "./pages/Analytics";
import Goals from "./pages/Goals";
import AI from "./pages/AI";
import Report from "./pages/Report";

function AuthPages() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Routes>
        <Route
          path="/sign-in/*"
          element={
            <SignIn
              routing="path"
              path="/sign-in"
              signUpUrl="/sign-up"
              afterSignInUrl="/"
            />
          }
        />
        <Route
          path="/sign-up/*"
          element={
            <SignUp
              routing="path"
              path="/sign-up"
              signInUrl="/sign-in"
              afterSignUpUrl="/"
            />
          }
        />
        <Route path="*" element={<Navigate to="/sign-in" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <SignedOut>
        <AuthPages />
      </SignedOut>

      <SignedIn>
        <AuthTokenBridge />
        <div className="flex bg-gray-50 h-screen">
          <Sidebar />
          <div className="flex flex-col flex-1 ml-64">
            <Navbar />
            <div className="flex-1 overflow-y-auto pt-16">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<Transaction />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/AI" element={<AI />} />
                <Route path="/reports" element={<Report />} />
                <Route path="/sign-in" element={<Navigate to="/" replace />} />
                <Route path="/sign-up" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>
        </div>
      </SignedIn>
    </Router>
  );
}

export default App;