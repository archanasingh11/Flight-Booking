import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import SearchPage from './pages/SearchPage';
import ListingPage from './pages/ListingPage';
import BookingPage from './pages/BookingPage';
import SuccessPage from './pages/SuccessPage';
import BookingHistoryPage from './pages/BookingHistoryPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/search" replace />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="flights" element={<ListingPage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="success" element={<SuccessPage />} />
          <Route path="history" element={<BookingHistoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
