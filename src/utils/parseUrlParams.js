export const parseUrlParams = () => {
  const params = new URLSearchParams(window.location.search);
  const getParam = (key, fallback = '') => params.get(key) || fallback;

  return {
    name: getParam('name', 'Your Name'),
    primary: getParam('primary', '#802662'),
    secondary: getParam('secondary', '#4D1F4D'),
    accent: getParam('accent', '#FFB266'),
    font_heading: getParam('font_heading', 'DM Sans'),
    font_body: getParam('font_body', 'DM Sans'),
    positioning: getParam('positioning', 'Your positioning statement'),
    oneliner: getParam('oneliner', 'Your one-liner here'),
    feel_words: getParam('feel_words', 'Strategic, credible, trusted'),
    rationale: getParam('rationale', 'These choices reflect your brand'),
    logo_1_url: getParam('logo_1_url', ''),
    logo_2_url: getParam('logo_2_url', ''),
    report_date: getParam('report_date', new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })),
    ready: getParam('ready', ''),
  };
};
