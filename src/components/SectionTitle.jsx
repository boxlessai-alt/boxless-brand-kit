import React from 'react';

const SectionTitle = ({ title, primaryColor }) => {
  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: '11px',
        letterSpacing: '3px',
        color: '#4D1F4D',
        textTransform: 'uppercase',
        borderBottom: `2px solid ${primaryColor}`,
        paddingBottom: '8px',
        marginBottom: '32px',
      }}
    >
      {title}
    </div>
  );
};

export default SectionTitle;
