import React from 'react';

const Header = () => {
  return (
    <header
      style={{
        height: '48px',
        background: '#4D1F4D',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 40px',
      }}
    >
      <span
        style={{
          color: 'white',
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: '13px',
          letterSpacing: '4px',
          textTransform: 'uppercase',
        }}
      >
        BOXLESS AI
      </span>
      <span
        style={{
          color: '#FFB266',
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: '12px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}
      >
        BRAND KIT
      </span>
    </header>
  );
};

export default Header;
