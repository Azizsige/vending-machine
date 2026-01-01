import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import History from "./pages/History";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
        {/* Navbar Sederhana */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">🤖 VendingApp</h1>
            <div className="space-x-6 font-medium">
              <Link to="/" className="hover:text-blue-500 transition">
                Machine
              </Link>
              <Link to="/history" className="hover:text-blue-500 transition">
                History
              </Link>
              <Link
                to="/admin"
                className="hover:text-blue-500 transition text-red-500"
              >
                Admin Panel
              </Link>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="container mx-auto p-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
