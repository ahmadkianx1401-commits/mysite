import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { DataProvider } from '@/context/DataContext';
import { ThemeProvider } from '@/context/ThemeContext';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import { Poets, Grammar, LiteraryDevices, ForgottenWords, HistorySection, Traitors, Etymology, BooksSection, LiteraryTimelinePage } from '@/pages/ContentPages';
import ExamSystem from '@/pages/ExamSystem';
import { Login, Register } from '@/pages/AuthPages';
import AdminPanel from '@/pages/AdminPanel';

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <DataProvider>
            <Routes>
              <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="poets" element={<Poets />} />
              <Route path="grammar" element={<Grammar />} />
              <Route path="literary-devices" element={<LiteraryDevices />} />
              <Route path="forgotten-words" element={<ForgottenWords />} />
              <Route path="history" element={<HistorySection />} />
              <Route path="traitors" element={<Traitors />} />
              <Route path="exams" element={<ExamSystem />} />
              <Route path="etymology" element={<Etymology />} />
              <Route path="books" element={<BooksSection />} />
              <Route path="literary-timeline" element={<LiteraryTimelinePage />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="admin" element={<AdminPanel />} />
            </Route>
            </Routes>
          </DataProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
