import React from 'react';
import SectionTitle from '../../components/SectionTitle';
import { hexToRgb } from '../../utils/hexToRgb';

const ColorPalettePage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  const colors = [
    { role: 'PRIMARY', hex: primaryColor, usage: 'Main brand color. Use for headlines, CTA buttons, and key design elements.' },
    { role: 'SECONDARY', hex: secondaryColor, usage: 'Supporting color. Use for backgrounds, borders, and secondary text.' },
    { role: 'ACCENT', hex: accentColor, usage: 'Highlight color. Use for icons, badges, and attention elements.' },
  ];

  return (
    <div className="page">
      <SectionTitle title="COLOR PALETTE" primaryColor={primaryColor} />
      {colors.map((color) => (
        <div
          key={color.role}
          style={{
            display: 'flex',
            flexDirection: 'row',
            width: '100%',
            height: '180px',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid #E5E7EB',
            marginBottom: '20px',
          }}
        >
          {/* Left side - color swatch */}
          <div
            style={{
              width: '40%',
              height: '100%',
              background: color.hex,
              borderRadius: '12px 0 0 12px',
            }}
          />
          {/* Right side - color details */}
          <div
            style={{
              width: '60%',
              height: '100%',
              padding: '20px',
              background: 'white',
            }}
          >
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: '10px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: '#6B7280',
                marginBottom: '8px',
              }}
            >
              {color.role}
            </div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontWeight: 500,
                fontSize: '32px',
                color: '#1A1A1A',
                marginBottom: '4px',
              }}
            >
              {color.hex}
            </div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontWeight: 400,
                fontSize: '13px',
                color: '#6B7280',
                marginBottom: '12px',
              }}
            >
              RGB({hexToRgb(color.hex)})
            </div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 400,
                fontSize: '13px',
                color: '#6B7280',
                lineHeight: 1.4,
              }}
            >
              {color.usage}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ColorPalettePage;
