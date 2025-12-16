import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './pages/Dashboard/Dashboard';
import CreateLoan from './pages/CreateLoan/CreateLoan';
import AnalysedLoans from './pages/AnalysedLoans/AnalysedLoans';
import Requests from './pages/Requests/Requests';
import Documents from './pages/Documents/Documents';
import './App.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="app-container">
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-loan" element={<CreateLoan />} />
            <Route path="/analysed-loans" element={<AnalysedLoans />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/documents" element={<Documents />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
};

export default App;
