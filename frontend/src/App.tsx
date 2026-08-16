import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import PlaylistView from './pages/PlaylistView';
import ArtistView from './pages/ArtistView';
import AlbumView from './pages/AlbumView';
import AIFeatures from './pages/AIFeatures';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="library" element={<Library />} />
          <Route path="playlist/:id" element={<PlaylistView />} />
          <Route path="artist/:id" element={<ArtistView />} />
          <Route path="album/:id" element={<AlbumView />} />
          <Route path="ai" element={<AIFeatures />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
