import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MusicPlayer from './MusicPlayer';
import LinkList from './LinkList';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function ProfilePage() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/profile/${username}`)
      .then(res => {
        if (!res.ok) throw new Error('Profile not found');
        return res.json();
      })
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <p>Profile not found</p>
      </div>
    );
  }

  const { bio, theme, musicUrl, links } = profile;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        backgroundColor: theme.background,
        color: theme.text,
        fontFamily: theme.font
      }}
    >
      <div className="max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4" style={{ color: theme.accent }}>
          @{username}
        </h1>
        {bio && <p className="text-lg mb-8">{bio}</p>}
        
        <LinkList links={links} accentColor={theme.accent} />
        
        {musicUrl && <MusicPlayer musicUrl={musicUrl} />}
        
        <a
          href={`/edit/${username}`}
          className="inline-block mt-8 px-4 py-2 rounded text-sm"
          style={{
            backgroundColor: theme.accent,
            color: theme.background
          }}
        >
          Edit Profile
        </a>
      </div>
    </div>
  );
}

export default ProfilePage;
