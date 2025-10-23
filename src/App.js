import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Translator from "./components/Translator";
import RandomStringGenerator from "./components/RandomStringGenerator";

export default function App() {
  return (
    <Router>
      <nav className="bg-gray-800 text-white p-4 flex justify-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/translator">Translator</Link>
        <Link to="/random">Random String</Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route
            path="/"
            element={<h1 className="text-3xl text-center font-bold">Welcome to CodexIntern Project 🚀</h1>}
          />
          <Route path="/translator" element={<Translator />} />
          <Route path="/random" element={<RandomStringGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}
