import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css'
import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './admin/AdminDashboard';
import AddProperty from './admin/AddProperty';

function App() {

  return (
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="add-property" element={<AddProperty />} />
        </Route>
      </Routes>
  );
}

export default App


