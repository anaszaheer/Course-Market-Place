import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import AuthTemp from './pages/AuthTemp';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import InstructorRoutes from './routes/InstructorRoutes';
import StudentRoutes from './routes/StudentRoutes';
import axios from './axiosSetup.js'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* auth routes */}
          <Route element={<AuthTemp />}>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* admin routes */}
          <Route path="admin" />

          {/* instructor routes */}
          <Route path="/instructor/*" element={<InstructorRoutes />} />

          {/* student routes */}
          <Route path='/student/*' element={<StudentRoutes />}/>

        </Routes>
      </BrowserRouter>

    </>
  );
}

export default App;
