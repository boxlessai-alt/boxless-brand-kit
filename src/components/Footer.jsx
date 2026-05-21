import React from 'react';

const Footer = ({ name, pageNum }) => {
  return (
    <footer
      style={{
        height: '36px',
        background: 'white',
        borderTop: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 40px',
      }}
    >
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: '11px',
          color: '#6B7280',
        }}
      >
        Prepared for {name}
      </span>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: '11px',
          color: '#6B7280',
        }}
      >
        Page {pageNum}
      </span>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: '11px',
          color: '#6B7280',
        }}
      >
        boxless-ai.com  |  Nairobi, Kenya
      </span>
    </footer>
  );
};

export default Footer;
