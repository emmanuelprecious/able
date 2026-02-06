import { Route, BrowserRouter as Router, Routes } from 'react-router';
import HomePage from './pages/home/HomePage';
import RefundPolicy from './pages/legal/RefundPolicy';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsAndConditions from './pages/legal/TermsAndConditions';

const baseAppName = import.meta.env.VITE_BASE_NAME;

function App() {
  return (
    <Router basename={baseAppName}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Routes>
    </Router>
  )
}

export default App;
