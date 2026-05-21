import React from 'react';

const BackCoverPage = ({ data, primaryColor, secondaryColor, accentColor }) => {
  return (
    <div
      className="page"
      style={{
        background: '#4D1F4D',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        height: '297mm',
      }}
    >
      {/* B lettermark */}
      <div style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        fontSize: '80px',
        color: '#FFB266',
        fontWeight: 'normal',
        lineHeight: 1,
      }}>
        B
      </div>

      {/* BOXLESS AI */}
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: '14px',
        color: 'white',
        letterSpacing: '6px',
        textTransform: 'uppercase',
        marginTop: '16px',
      }}>
        BOXLESS AI
      </div>

      {/* Thin amber horizontal line */}
      <div style={{
        width: '60px',
        height: '1px',
        background: '#FFB266',
        margin: '20px auto',
      }} />

      {/* Tagline */}
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: '32px',
        color: 'white',
        marginTop: '16px',
      }}>
        Your brand is ready.
      </div>

      {/* Subtext line 1 */}
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: '15px',
        color: 'white',
        opacity: 0.8,
        marginTop: '24px',
      }}>
        Questions about your brand kit?
      </div>

      {/* Subtext line 2 */}
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: '15px',
        color: 'white',
        opacity: 0.8,
        marginTop: '4px',
      }}>
        Reply to the email this was delivered with.
      </div>

      {/* Website at bottom */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: '13px',
        color: '#FFB266',
      }}>
        boxless-ai.com
      </div>
    </div>
  );
};

export default BackCoverPage;
