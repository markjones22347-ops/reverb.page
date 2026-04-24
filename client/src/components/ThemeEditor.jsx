import { useState } from 'react';

function ThemeEditor({ theme, onThemeChange }) {
  const [localTheme, setLocalTheme] = useState(theme);

  const handleChange = (field, value) => {
    const newTheme = { ...localTheme, [field]: value };
    setLocalTheme(newTheme);
    onThemeChange(newTheme);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Theme</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-2">Background Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={localTheme.background}
              onChange={(e) => handleChange('background', e.target.value)}
              className="w-12 h-12 rounded cursor-pointer"
            />
            <input
              type="text"
              value={localTheme.background}
              onChange={(e) => handleChange('background', e.target.value)}
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="block mb-2">Text Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={localTheme.text}
              onChange={(e) => handleChange('text', e.target.value)}
              className="w-12 h-12 rounded cursor-pointer"
            />
            <input
              type="text"
              value={localTheme.text}
              onChange={(e) => handleChange('text', e.target.value)}
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="block mb-2">Accent Color</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={localTheme.accent}
              onChange={(e) => handleChange('accent', e.target.value)}
              className="w-12 h-12 rounded cursor-pointer"
            />
            <input
              type="text"
              value={localTheme.accent}
              onChange={(e) => handleChange('accent', e.target.value)}
              className="flex-1 p-2 rounded bg-gray-800 border border-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="block mb-2">Font</label>
          <select
            value={localTheme.font}
            onChange={(e) => handleChange('font', e.target.value)}
            className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          >
            <option value="sans-serif">Sans Serif</option>
            <option value="serif">Serif</option>
            <option value="monospace">Monospace</option>
            <option value="cursive">Cursive</option>
          </select>
        </div>
      </div>

      <div
        className="p-4 rounded-lg"
        style={{
          backgroundColor: localTheme.background,
          color: localTheme.text,
          fontFamily: localTheme.font
        }}
      >
        <p style={{ color: localTheme.accent }}>Preview Text</p>
        <p>This is how your profile will look with these colors.</p>
      </div>
    </div>
  );
}

export default ThemeEditor;
