import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccentColorPickerProps {
  currentColor: string;
  onColorChange: (color: string) => void;
  isDark: boolean;
}

const PRESET_COLORS = [
  { name: 'Purple', value: '#A855F7' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Red', value: '#EF4444' },
  { name: 'Orange', value: '#F97316' },
  { name: 'Amber', value: '#F59E0B' },
  { name: 'Yellow', value: '#FBBF24' },
  { name: 'Green', value: '#10B981' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Teal', value: '#14B8A6' },
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Indigo', value: '#6366F1' },
];

export const AccentColorPicker: React.FC<AccentColorPickerProps> = ({
  currentColor,
  onColorChange,
  isDark,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(currentColor);

  const currentColorName =
    PRESET_COLORS.find((c) => c.value === currentColor)?.name || 'Custom';

  const handleColorSelect = (color: string) => {
    onColorChange(color);
    setCustomColor(color);
    setIsOpen(false);
  };

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setCustomColor(color);
    onColorChange(color);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Accent Color
        </label>

        {/* Color Preview and Dropdown */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full px-4 py-3 rounded-xl border-2 flex items-center justify-between transition-all ${
            isDark
              ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg shadow-md"
              style={{ backgroundColor: currentColor }}
            />
            <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {currentColorName}
            </span>
          </div>
          <ChevronDown
            className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''} ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div
            className={`absolute mt-2 w-80 rounded-xl shadow-2xl border-2 p-4 z-50 ${
              isDark
                ? 'bg-gray-800 border-gray-700'
                : 'bg-white border-gray-200'
            }`}
          >
            {/* Preset Colors Grid */}
            <div className="mb-4">
              <p className={`text-xs font-semibold mb-3 uppercase tracking-wider ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Preset Colors
              </p>
              <div className="grid grid-cols-6 gap-2">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => handleColorSelect(color.value)}
                    className={`w-full aspect-square rounded-lg transition-all hover:scale-110 ${
                      currentColor === color.value
                        ? isDark
                          ? 'ring-2 ring-offset-2 ring-gray-500'
                          : 'ring-2 ring-offset-2 ring-gray-400'
                        : ''
                    }`}
                    style={{
                      backgroundColor: color.value,
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className={`h-px my-4 ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`} />

            {/* Custom Color Picker */}
            <div>
              <p className={`text-xs font-semibold mb-3 uppercase tracking-wider ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Custom Color
              </p>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={customColor}
                  onChange={handleCustomColorChange}
                  className="w-16 h-10 rounded-lg cursor-pointer border-2"
                  style={{
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  }}
                />
                <input
                  type="text"
                  value={customColor.toUpperCase()}
                  onChange={(e) => {
                    const color = e.target.value;
                    if (/^#[0-9A-F]{6}$/i.test(color)) {
                      onColorChange(color);
                      setCustomColor(color);
                    }
                  }}
                  placeholder="#000000"
                  className={`flex-1 px-3 py-2 rounded-lg border-2 font-mono text-sm ${
                    isDark
                      ? 'border-gray-700 bg-gray-700 text-white'
                      : 'border-gray-200 bg-gray-50 text-gray-900'
                  } focus:outline-none`}
                />
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className={`w-full mt-4 py-2 rounded-lg font-semibold transition-colors ${
                isDark
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
            >
              Done
            </button>
          </div>
        )}
      </div>

      {/* Color Info */}
      <div className={`p-3 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Current color: <span className="font-mono font-semibold">{currentColor.toUpperCase()}</span>
        </p>
      </div>
    </div>
  );
};

