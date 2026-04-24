import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProfilePage from './components/ProfilePage';
import EditProfilePage from './components/EditProfilePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EditProfilePage />} />
        <Route path="/:username" element={<ProfilePage />} />
        <Route path="/edit/:username" element={<EditProfilePage />} />
      </Routes>
    </Router>
  );
}

export default App;
