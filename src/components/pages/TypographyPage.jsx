import React from 'react';
import SectionTitle from '../../components/SectionTitle';

const TypographyPage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  const headingFont = data.font_heading || 'DM Sans';
  const bodyFont = data.font_body || 'DM Sans';

  const alphabet = 'Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz';
  const numbers = '0 1 2 3 4 5 6 7 8 9';
  const sampleSentence = 'Building businesses that are easier to understand, easier to trust, easier to choose.';

  return (
    <div className="page">
      <SectionTitle title="TYPOGRAPHY" primaryColor={primaryColor} />

      {/* HEADING FONT SECTION */}
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: '10px',
          color: '#6B7280',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}
      >
        HEADING FONT
      </div>
      <div
        style={{
          fontFamily: `'${headingFont}', sans-serif`,
          fontSize: '48px',
          color: primaryColor,
          marginBottom: '20px',
        }}
      >
        {headingFont}
      </div>
      <div
        style={{
          fontFamily: `'${headingFont}', sans-serif`,
          fontSize: '18px',
          color: '#1A1A1A',
          lineHeight: 1.6,
          marginBottom: '16px',
          wordBreak: 'break-all',
        }}
      >
        {alphabet}
      </div>
      <div
        style={{
          fontFamily: `'${headingFont}', sans-serif`,
          fontSize: '24px',
          color: '#4D1F4D',
          marginBottom: '16px',
        }}
      >
        {numbers}
      </div>
      <div
        style={{
          fontFamily: `'${headingFont}', sans-serif`,
          fontSize: '16px',
          color: '#1A1A1A',
          lineHeight: 1.6,
          marginBottom: '32px',
        }}
      >
        {sampleSentence}
      </div>

      {/* Divider line */}
      <div
        style={{
          width: '100%',
          height: '1px',
          background: '#E5E7EB',
          marginBottom: '32px',
        }}
      />

      {/* BODY FONT SECTION */}
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: '10px',
          color: '#6B7280',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}
      >
        BODY FONT
      </div>
      <div
        style={{
          fontFamily: `'${bodyFont}', sans-serif`,
          fontSize: '48px',
          color: primaryColor,
          marginBottom: '20px',
        }}
      >
        {bodyFont}
      </div>
      <div
        style={{
          fontFamily: `'${bodyFont}', sans-serif`,
          fontSize: '18px',
          color: '#1A1A1A',
          lineHeight: 1.6,
          marginBottom: '16px',
          wordBreak: 'break-all',
        }}
      >
        {alphabet}
      </div>
      <div
        style={{
          fontFamily: `'${bodyFont}', sans-serif`,
          fontSize: '24px',
          color: '#4D1F4D',
          marginBottom: '16px',
        }}
      >
        {numbers}
      </div>
      <div
        style={{
          fontFamily: `'${bodyFont}', sans-serif`,
          fontSize: '16px',
          color: '#1A1A1A',
          lineHeight: 1.6,
          marginBottom: '32px',
        }}
      >
        {sampleSentence}
      </div>

      {/* USAGE RULES BOX */}
      <div
        style={{
          background: '#FAF5F8',
          borderRadius: '8px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        {/* LEFT column */}
        <div style={{ width: '50%' }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '10px',
              color: '#6B7280',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            USE FOR HEADINGS
          </div>
          <div
            style={{
              fontFamily: `'${headingFont}', sans-serif`,
              fontWeight: 700,
              fontSize: '16px',
              color: '#1A1A1A',
              marginBottom: '12px',
            }}
          >
            {headingFont}
          </div>
          <div
            style={{
              fontFamily: `'${headingFont}', sans-serif`,
              fontWeight: 700,
              fontSize: '32px',
              color: '#1A1A1A',
              lineHeight: 1.2,
            }}
          >
            32px
          </div>
          <div
            style={{
              fontFamily: `'${headingFont}', sans-serif`,
              fontWeight: 700,
              fontSize: '24px',
              color: '#1A1A1A',
              lineHeight: 1.2,
            }}
          >
            24px
          </div>
          <div
            style={{
              fontFamily: `'${headingFont}', sans-serif`,
              fontWeight: 700,
              fontSize: '18px',
              color: '#1A1A1A',
              lineHeight: 1.2,
            }}
          >
            18px
          </div>
        </div>

        {/* RIGHT column */}
        <div style={{ width: '50%' }}>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: '10px',
              color: '#6B7280',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '8px',
            }}
          >
            USE FOR BODY
          </div>
          <div
            style={{
              fontFamily: `'${bodyFont}', sans-serif`,
              fontWeight: 400,
              fontSize: '16px',
              color: '#1A1A1A',
              marginBottom: '12px',
            }}
          >
            {bodyFont}
          </div>
          <div
            style={{
              fontFamily: `'${bodyFont}', sans-serif`,
              fontSize: '15px',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1.6,
            }}
          >
            15-16px / Regular / Line height 1.6
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypographyPage;
