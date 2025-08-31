import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/user/Login.js';
import Register from './components/user/Register.js';
import MainPage from './components/main_pages/MainPage.js';
import CreateRide from './components/user/create/CreateRide.js'; // Assuming you have a CreateRide component

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/MainPage" element={<MainPage />} />
        <Route path="/CreateRide" element={<CreateRide />} />
      </Routes>
    </Router>
  );
}

export default App;
