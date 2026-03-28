import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import ReportView from './components/ReportView/ReportView.jsx';
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/report/sales" replace />} />
            <Route
              path="/report/sales"
              element={<ReportView title="Sales Performance" type="sales" />}
            />
            <Route
              path="/report/usage"
              element={<ReportView title="User Activity" type="usage" />}
            />
            <Route
              path="/report/students"
              element={<ReportView title="Student Analytics" type="students" />}
            />
            <Route path="*" element={<div className="error-page">Page Not Found</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
