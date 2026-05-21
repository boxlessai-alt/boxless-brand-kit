import React from 'react';
import SectionTitle from '../SectionTitle';

const Label = ({ children, marginBottom = '12px' }) => (
  <div
    style={{
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      fontSize: '10px',
      color: '#6B7280',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      marginBottom,
    }}
  >
    {children}
  </div>
);

const BrandVoicePage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  const feelWords = data.feel_words
    ? data.feel_words.split(',').map((w) => w.trim()).filter(Boolean)
    : [];

  return (
    <div>
      <SectionTitle title="BRAND VOICE" primaryColor={primaryColor} />

      {/* POSITIONING STATEMENT */}
      <Label>YOUR POSITIONING STATEMENT</Label>
      <div
        style={{
          borderLeft: `4px solid ${primaryColor}`,
          background: '#FAF5F8',
          padding: '24px 28px',
          borderRadius: '0 8px 8px 0',
          marginBottom: '32px',
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '18px',
            color: '#1A1A1A',
            lineHeight: 1.6,
          }}
        >
          {data.positioning}
        </div>
      </div>

      {/* ONE-LINER */}
      <Label>BANNER ONE-LINER</Label>
      <div
        style={{
          background: accentColor,
          borderRadius: '100px',
          padding: '16px 28px',
          display: 'inline-block',
          marginBottom: '32px',
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: '20px',
            color: '#1A1A1A',
          }}
        >
          {data.oneliner}
        </span>
      </div>

      {/* BRAND FEELING */}
      <Label>HOW YOUR BRAND FEELS</Label>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '12px',
          marginBottom: '32px',
        }}
      >
        {feelWords.map((word, idx) => (
          <span
            key={idx}
            style={{
              background: primaryColor,
              color: 'white',
              borderRadius: '100px',
              padding: '8px 20px',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            {word}
          </span>
        ))}
      </div>

      {/* BRAND RATIONALE */}
      <Label>WHY THESE CHOICES</Label>
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: '15px',
          color: '#6B7280',
          lineHeight: 1.6,
        }}
      >
        {data.rationale}
      </div>
    </div>
  );
};

export default BrandVoicePage;
