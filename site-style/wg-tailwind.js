/* Maps the Tailwind colours, fonts and corners used by the simulator and the GCM Explorer to the shared palette in wg.css.
   Load right after the Tailwind script. It changes looks only. Light pages add class "wg-invert" to <html>. */
(function () {
  var slate = { 50: '#E6ECF5', 100: '#E6ECF5', 200: '#E6ECF5', 300: '#C9D2DF', 400: '#B9C4D4', 500: '#8593AA', 600: '#3A4A63', 700: '#243146', 800: '#101A2B', 900: '#0B111C', 950: '#06080D' };
  var blue = { 300: '#9DBEFF', 400: '#6C9CFF', 500: '#6C9CFF', 600: '#0F52BA', 700: '#0F52BA', 900: '#0F2A57', 950: '#0A1830' };
  var colors = {
    slate: slate, blue: blue,
    red: { 400: '#FF8593', 500: '#FF6B7D', 600: '#D7263D', 700: '#A81C30', 900: '#7A0F1F', 950: '#3A0A14' },
    green: { 400: '#5FD39B', 500: '#48C088', 600: '#1A7046', 700: '#17653F', 900: '#0F3A29', 950: '#0A2419' }
  };
  if (document.documentElement.classList.contains('wg-invert')) {
    colors.white = '#0B111C';
    colors.gray = { 50: '#06080D', 100: '#101A2B', 200: '#1D2A40', 500: '#8593AA', 600: '#B9C4D4', 700: '#B9C4D4', 900: '#E6ECF5' };
    colors.indigo = { 50: '#101A2B', 600: '#6C9CFF', 700: '#6C9CFF', 900: '#E6ECF5' };
    colors.yellow = { 50: '#1A150A', 400: '#D9A13B', 600: '#D9C9A3', 700: '#E8BE68' };
  }
  tailwind.config = { theme: { extend: {
    colors: colors,
    fontFamily: { sans: ['"IBM Plex Sans"', '"Segoe UI"', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'Consolas', 'monospace'] },
    borderRadius: { lg: '0', xl: '0', '2xl': '0' }
  } } };
})();
