import React, { useState, useEffect } from 'react';
import { parseUrlParams } from './utils/parseUrlParams';
import { loadFont } from './utils/loadFont';
import PageWrapper from './components/PageWrapper';
import CoverPage from './components/pages/CoverPage';
import ColorPalettePage from './components/pages/ColorPalettePage';
import TypographyPage from './components/pages/TypographyPage';
import LogoOptionsPage from './components/pages/LogoOptionsPage';
import BrandVoicePage from './components/pages/BrandVoicePage';
import UsageGuidelinesPage from './components/pages/UsageGuidelinesPage';
import BackCoverPage from './components/pages/BackCoverPage';

const App = () => {
  const [params, setParams] = useState(() => parseUrlParams());
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const primaryColor = params.primary;
  const secondaryColor = params.secondary;
  const accentColor = params.accent;

  useEffect(() => {
    loadFont(params.font_heading);
    loadFont(params.font_body);

    document.fonts.ready.then(() => {
      setFontsLoaded(true);
      document.body.setAttribute('data-ready', 'true');
    });

    if (params.ready === 'true') {
      document.body.setAttribute('data-ready', 'true');
    }
  }, []);

  return (
    <>
      <CoverPage
        data={params}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        accentColor={accentColor}
      />
      <PageWrapper name={params.name} pageNum={2}>
        <ColorPalettePage
          data={params}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      </PageWrapper>
      <PageWrapper name={params.name} pageNum={3}>
        <TypographyPage
          data={params}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      </PageWrapper>
      <PageWrapper name={params.name} pageNum={4}>
        <LogoOptionsPage
          data={params}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      </PageWrapper>
      <PageWrapper name={params.name} pageNum={5}>
        <BrandVoicePage
          data={params}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      </PageWrapper>
      <PageWrapper name={params.name} pageNum={6}>
        <UsageGuidelinesPage
          data={params}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          accentColor={accentColor}
        />
      </PageWrapper>
      <BackCoverPage
        data={params}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        accentColor={accentColor}
      />
    </>
  );
};

export default App;
