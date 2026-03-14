import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";
import Analytics from "./pages/Analytics";
import Goals from "./pages/Goals";
import AI from "./pages/AI";
import Report from "./pages/Report";

function App() {
  return (
    <Router>
      <div className="flex bg-gray-50 h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Area */}
        <div className="flex flex-col flex-1 ml-64">
          <Navbar />

          <div className="flex-1 overflow-y-auto pt-16">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/transactions" element={<Transaction />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/goals" element={<Goals/>} />
              <Route path="/AI" element={<AI/>}></Route>
              <Route path="/reports" element={<Report/>}/>


            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;