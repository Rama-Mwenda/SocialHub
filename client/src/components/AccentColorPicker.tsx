import React from 'react';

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
  const handleColorSelect = (color: string) => {
    onColorChange(color);
  };

  return (
    <div className="space-y-4">
      <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        Accent Color
      </label>
      
      {/* Color Grid */}
      <div className="grid grid-cols-6 gap-3">
        {PRESET_COLORS.map((color) => (
          <button
            key={color.value}
            onClick={() => handleColorSelect(color.value)}
            className={`aspect-square rounded-lg transition-all hover:scale-110 active:scale-95 ${
              currentColor === color.value
                ? isDark
                  ? 'ring-4 ring-gray-500 shadow-lg'
                  : 'ring-4 ring-gray-400 shadow-lg'
                : 'shadow-md hover:shadow-lg'
            }`}
            style={{
              backgroundColor: color.value,
            }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
};

