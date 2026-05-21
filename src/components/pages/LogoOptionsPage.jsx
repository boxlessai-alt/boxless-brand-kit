import React, { useState } from 'react';
import SectionTitle from '../SectionTitle';
import { getDriveDirectUrl } from '../../utils/driveUrl';

const LogoOption = ({ label, logoUrl, primaryColor }) => {
  const [imgError, setImgError] = useState(false);
  const resolvedUrl = logoUrl ? getDriveDirectUrl(logoUrl) : null;
  const showImage = resolvedUrl && !imgError;

  return (
    <div style={{ marginBottom: 40 }}>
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
        {label}
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', gap: '20px', marginBottom: '8px' }}>
        {/* Light Background */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              flex: 1,
              background: 'white',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              padding: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showImage ? (
              <img
                src={resolvedUrl}
                alt={`${label} light`}
                style={{
                  maxHeight: '80px',
                  maxWidth: '100%',
                  objectFit: 'contain',
                }}
                onError={() => setImgError(true)}
              />
            ) : (
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '18px',
                  color: primaryColor,
                  fontWeight: 700,
                }}
              >
                [{label}]
              </span>
            )}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10px',
              color: '#6B7280',
              textAlign: 'center',
              marginTop: '8px',
            }}
          >
            LIGHT BACKGROUND
          </div>
        </div>

        {/* Dark Background */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              flex: 1,
              background: primaryColor,
              borderRadius: '8px',
              padding: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showImage ? (
              <img
                src={resolvedUrl}
                alt={`${label} dark`}
                style={{
                  maxHeight: '80px',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
                onError={() => setImgError(true)}
              />
            ) : (
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '18px',
                  color: 'white',
                  fontWeight: 700,
                }}
              >
                [{label}]
              </span>
            )}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10px',
              color: '#6B7280',
              textAlign: 'center',
              marginTop: '8px',
              opacity: 0.5,
            }}
          >
            DARK BACKGROUND
          </div>
        </div>
      </div>

      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '12px',
          color: '#6B7280',
          textAlign: 'center',
          marginTop: '8px',
        }}
      >
        Delivered in SVG + PNG formats
      </div>
    </div>
  );
};

const LogoOptionsPage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  return (
    <div>
      <SectionTitle title="LOGO OPTIONS" primaryColor={primaryColor} />
      <LogoOption label="OPTION 1" logoUrl={data.logo_1_url} primaryColor={primaryColor} />
      <LogoOption label="OPTION 2" logoUrl={data.logo_2_url} primaryColor={primaryColor} />
    </div>
  );
};

export default LogoOptionsPage;
