import React from 'react';
import SectionTitle from '../SectionTitle';

const doItems = [
  'Use your primary color for headlines and key elements',
  'Keep your logo with clear space around it',
  'Use your heading font for all titles',
  'Apply your color palette consistently across all touchpoints',
  'Use your one-liner on your LinkedIn banner exactly as written',
];

const doNotItems = [
  'Use off-brand colors that are not in your palette',
  'Stretch or distort your logo',
  'Mix fonts from outside your type system',
  'Use more than 3 colors in one design',
  'Change your positioning statement without consulting Boxless AI',
];

const UsageGuidelinesPage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  return (
    <div>
      <SectionTitle title="USAGE GUIDELINES" primaryColor={primaryColor} />

      <div style={{ display: 'flex', flexDirection: 'row', gap: '40px' }}>
        {/* LEFT COLUMN — DO */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              color: '#10B981',
              marginBottom: '16px',
            }}
          >
            ✓ DO
          </div>
          {doItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'row',
                marginBottom: '16px',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  color: '#10B981',
                  fontSize: '16px',
                  marginRight: '12px',
                  flexShrink: 0,
                }}
              >
                ✓
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#1A1A1A',
                  lineHeight: 1.5,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN — DO NOT */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '16px',
              color: '#EF4444',
              marginBottom: '16px',
            }}
          >
            ✗ DO NOT
          </div>
          {doNotItems.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'row',
                marginBottom: '16px',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  color: '#EF4444',
                  fontSize: '16px',
                  marginRight: '12px',
                  flexShrink: 0,
                }}
              >
                ✗
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#1A1A1A',
                  lineHeight: 1.5,
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM NOTE */}
      <div
        style={{
          background: accentColor,
          borderRadius: '8px',
          padding: '20px',
          marginTop: '32px',
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '14px',
            color: '#1A1A1A',
            lineHeight: 1.6,
          }}
        >
          Your brand kit is the foundation. Every piece of content you create should feel like it came from the same place.
        </div>
      </div>
    </div>
  );
};

export default UsageGuidelinesPage;
