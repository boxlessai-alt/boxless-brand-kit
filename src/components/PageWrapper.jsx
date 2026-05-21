import React from 'react';
import Header from './Header';
import Footer from './Footer';

const PageWrapper = ({ children, name, pageNum }) => {
  return (
    <div
      className="page"
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '297mm',
      }}
    >
      <Header />
      <div
        style={{
          flex: 1,
          padding: '32px 40px',
        }}
      >
        {children}
      </div>
      <Footer name={name} pageNum={pageNum} />
    </div>
  );
};

export default PageWrapper;
