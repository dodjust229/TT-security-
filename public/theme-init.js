(() => {
  const root = document.documentElement;
  let language = 'fr';
  let theme = null;

  try {
    const storedLanguage = window.localStorage.getItem('tt-security-language');
    const storedTheme = window.localStorage.getItem('tt-security-theme');
    if (storedLanguage === 'en' || storedLanguage === 'de' || storedLanguage === 'fr') {
      language = storedLanguage;
    }
    if (storedTheme === 'light' || storedTheme === 'dark') {
      theme = storedTheme;
    }
  } catch {
    // Browser storage is optional; use the default language and system theme.
  }

  root.lang = language;
  root.dataset.theme =
    theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute('content', root.dataset.theme === 'dark' ? '#0B1220' : '#F8FAFE');
  }
})();
