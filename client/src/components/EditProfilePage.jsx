import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ThemeEditor from './ThemeEditor';
import MusicPlayer from './MusicPlayer';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function EditProfilePage() {
  const { username } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: username || '',
    bio: '',
    theme: {
      background: '#000000',
      text: '#ffffff',
      accent: '#ff00ff',
      font: 'sans-serif'
    },
    musicUrl: '',
    links: [{ title: '', url: '' }]
  });

  const [loading, setLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    if (username) {
      fetch(`${API_URL}/api/profile/${username}`)
        .then(res => res.json())
        .then(data => {
          setFormData({
            username: data.username,
            bio: data.bio || '',
            theme: data.theme,
            musicUrl: data.musicUrl || '',
            links: data.links.length > 0 ? data.links : [{ title: '', url: '' }]
          });
        })
        .catch(() => {
          // Profile doesn't exist, continue with defaults
        });
    }
  }, [username]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleThemeChange = (theme) => {
    setFormData(prev => ({ ...prev, theme }));
  };

  const handleLinkChange = (index, field, value) => {
    const newLinks = [...formData.links];
    newLinks[index][field] = value;
    setFormData(prev => ({ ...prev, links: newLinks }));
  };

  const addLink = () => {
    setFormData(prev => ({
      ...prev,
      links: [...prev.links, { title: '', url: '' }]
    }));
  };

  const removeLink = (index) => {
    const newLinks = formData.links.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, links: newLinks.length > 0 ? newLinks : [{ title: '', url: '' }] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        navigate(`/${formData.username}`);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (previewMode) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-8"
        style={{
          backgroundColor: formData.theme.background,
          color: formData.theme.text,
          fontFamily: formData.theme.font
        }}
      >
        <div className="max-w-md w-full text-center">
          <h1 className="text-4xl font-bold mb-4" style={{ color: formData.theme.accent }}>
            @{formData.username || 'username'}
          </h1>
          {formData.bio && <p className="text-lg mb-8">{formData.bio}</p>}
          
          <div className="space-y-4 mb-8">
            {formData.links.map((link, index) => (
              link.title && link.url && (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full p-4 rounded-lg text-center transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: formData.theme.accent,
                    color: formData.theme.background
                  }}
                >
                  {link.title}
                </a>
              )
            ))}
          </div>
          
          {formData.musicUrl && <MusicPlayer musicUrl={formData.musicUrl} />}
          
          <button
            onClick={() => setPreviewMode(false)}
            className="mt-8 px-4 py-2 rounded"
            style={{
              backgroundColor: formData.theme.accent,
              color: formData.theme.background
            }}
          >
            Back to Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Create Your Profile</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-800 border border-gray-700"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-800 border border-gray-700"
              rows="3"
            />
          </div>

          <ThemeEditor theme={formData.theme} onThemeChange={handleThemeChange} />

          <div>
            <label className="block mb-2">Background Music URL</label>
            <input
              type="url"
              name="musicUrl"
              value={formData.musicUrl}
              onChange={handleChange}
              className="w-full p-3 rounded bg-gray-800 border border-gray-700"
              placeholder="https://example.com/song.mp3"
            />
          </div>

          <div>
            <label className="block mb-2">Links</label>
            {formData.links.map((link, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={link.title}
                  onChange={(e) => handleLinkChange(index, 'title', e.target.value)}
                  className="flex-1 p-3 rounded bg-gray-800 border border-gray-700"
                  placeholder="Title"
                />
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) => handleLinkChange(index, 'url', e.target.value)}
                  className="flex-1 p-3 rounded bg-gray-800 border border-gray-700"
                  placeholder="URL"
                />
                {formData.links.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLink(index)}
                    className="px-4 py-2 bg-red-600 rounded"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addLink}
              className="px-4 py-2 bg-gray-700 rounded"
            >
              Add Link
            </button>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setPreviewMode(true)}
              className="flex-1 px-6 py-3 bg-gray-700 rounded hover:bg-gray-600"
            >
              Preview
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-purple-600 rounded hover:bg-purple-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfilePage;
