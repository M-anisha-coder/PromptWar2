import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Result from './pages/Result';
import SavedTrips from './pages/SavedTrips';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/result" element={<Result />} />
            <Route path="/saved" element={<SavedTrips />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
