import { Route, BrowserRouter as Router, Routes } from 'react-router';
import HomePage from './pages/home/HomePage';
import AppLayout from './layouts/appLayout';

const baseAppName = import.meta.env.VITE_BASE_NAME;

function App() {

  return (
    <Router basename={baseAppName}>
      <Routes>
        <Route
          path="/*"
          element={
            // <ProtectedRoute>
            //   <AppLayout />
            // </ProtectedRoute>
            <AppLayout />
          }
        > 
        {/* <Route path="/home" element={<HomePage />} /> */}
        </Route>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </Router>
  )
}

export default App;