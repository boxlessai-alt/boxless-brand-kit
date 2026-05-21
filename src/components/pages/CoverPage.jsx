import React from 'react';

const CoverPage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  return (
    <div className="page" style={{ display: 'flex', flexDirection: 'column', height: '297mm' }}>
      {/* Top half */}
      <div style={{
        flex: 1,
        background: primaryColor,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* B lettermark */}
        <div style={{
          fontFamily: "'Georgia', 'Times New Roman', serif",
          fontSize: '120px',
          color: 'white',
          fontWeight: 'normal',
          lineHeight: 1,
        }}>
          B
        </div>

        {/* BOXLESS AI text */}
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: '12px',
          color: 'white',
          letterSpacing: '6px',
          textTransform: 'uppercase',
          marginTop: '16px',
        }}>
          BOXLESS AI
        </div>

        {/* Thin white horizontal line */}
        <div style={{
          width: '60px',
          height: '1px',
          background: 'white',
          margin: '20px auto',
        }} />

        {/* BRAND KIT */}
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: '42px',
          color: 'white',
        }}>
          BRAND KIT
        </div>

        {/* Client name */}
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: '22px',
          color: 'white',
          opacity: 0.85,
          marginTop: '12px',
        }}>
          {data.name}
        </div>
      </div>

      {/* Bottom half */}
      <div style={{
        flex: 1,
        background: 'white',
        display: 'flex',
        flexDirection: 'row',
        padding: '40px',
      }}>
        {/* Left column (60%) - color circles + subtitle */}
        <div style={{
          width: '60%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {/* Color circles */}
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: primaryColor,
            }} />
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: secondaryColor,
              marginLeft: '-12px',
            }} />
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: accentColor,
              marginLeft: '-12px',
            }} />
          </div>

          {/* Subtitle text */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '13px',
            color: '#6B7280',
            letterSpacing: '1px',
            marginTop: '24px',
          }}>
            Color Palette &bull; Typography &bull; Logo Options &bull; Brand Voice
          </div>
        </div>

        {/* Right column (40%) - date, prepared by */}
        <div style={{
          width: '40%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}>
          {/* PREPARED ON label */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '11px',
            color: '#6B7280',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            PREPARED ON
          </div>

          {/* Date */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '14px',
            color: '#1A1A1A',
            marginTop: '4px',
          }}>
            {data.report_date}
          </div>

          {/* Divider line */}
          <div style={{
            width: '40px',
            height: '1px',
            background: '#E5E7EB',
            margin: '12px 0',
          }} />

          {/* Prepared by */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '13px',
            color: '#6B7280',
          }}>
            Prepared by
          </div>

          {/* Boxless AI Ltd */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: '13px',
            color: '#4D1F4D',
            marginTop: '2px',
          }}>
            Boxless AI Ltd
          </div>

          {/* Nairobi, Kenya */}
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: '13px',
            color: '#4D1F4D',
            marginTop: '2px',
          }}>
            Nairobi, Kenya
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
