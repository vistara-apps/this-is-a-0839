import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Header from './components/layout/Header';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import ExecutePage from './pages/ExecutePage';
import OptimizePage from './pages/OptimizePage';
import DashboardPage from './pages/DashboardPage';
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-bg">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/execute" element={<ExecutePage />} />
              <Route path="/optimize" element={<OptimizePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;