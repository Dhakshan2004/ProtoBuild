import type { PortfolioData } from '../types/portfolio';

function esc(str: string): string {
  return String(str || '').replace(/[&<>"']/g, (s) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[s] || s;
  });
}

/**
 * Wraps the live rendered portfolio HTML into a standalone, self-contained
 * HTML file styled with Tailwind CDN and the user's selected font & color mode.
 */
export function buildStandaloneHtml(data: PortfolioData, renderedMarkup: string): string {
  const fullName = `${data.profile.firstName} ${data.profile.lastName}`.trim() || 'Portfolio';
  const font = data.settings.font || 'Poppins';
  const isDark = data.settings.mode === 'dark';
  const fontQuery = encodeURIComponent(font);

  return `<!DOCTYPE html>
<html lang="en" class="${isDark ? 'dark' : ''}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullName)} — Portfolio</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=${fontQuery}:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            'royal-blue': '#DC2626',
            'light-primary': '#DC2626',
            'light-on-primary': '#FFFFFF',
            'light-primary-container': '#B91C1C',
            'light-secondary-container': '#FEE2E2',
            'light-on-secondary-container': '#7F1D1D',
            'light-surface': '#FFFFFF',
            'light-surface-dim': '#E4E4E7',
            'light-surface-bright': '#FFFFFF',
            'light-surface-container-low': '#F4F4F5',
            'light-surface-container': '#F1F1F3',
            'light-on-surface': '#111115',
            'light-on-surface-variant': '#52525B',
            'light-outline-variant': '#D4D4D8',
            'light-inverse-surface': '#991B1B',
            'light-inverse-on-surface': '#FFFFFF',
            'dark-primary': '#FECACA',
            'dark-surface': '#8F1A1A',
            'dark-surface-container': 'rgba(127, 29, 29, 0.56)',
            'dark-surface-container-low': 'rgba(127, 29, 29, 0.42)',
            'dark-surface-container-high': 'rgba(153, 27, 27, 0.72)',
            'dark-surface-container-highest': 'rgba(254, 202, 202, 0.26)',
            'dark-secondary-container': 'rgba(254, 226, 226, 0.22)',
            'dark-on-surface': '#FFFFFF',
            'dark-on-surface-variant': '#FEE2E2',
            'dark-outline-variant': 'rgba(254, 202, 202, 0.34)',
          },
          fontFamily: {
            display: ['"${esc(font)}"', 'sans-serif'],
            headline: ['"${esc(font)}"', 'sans-serif'],
            title: ['"${esc(font)}"', 'sans-serif'],
            body: ['"${esc(font)}"', 'sans-serif'],
            label: ['"${esc(font)}"', 'sans-serif'],
            mono: ['"Source Code Pro"', 'monospace'],
          },
          spacing: {
            'gutter-xs': '4px',
            'gutter-sm': '8px',
            'gutter-md': '16px',
            'gutter-lg': '24px',
            'gutter-xl': '32px',
            'section': '48px',
          }
        }
      }
    };
  </script>
  <style>
    .red-gradient-canvas {
      background: linear-gradient(135deg, #991B1B 0%, #DC2626 52%, #F87171 100%);
    }
    :root {
      --pf-card-opacity: ${((data.settings.cardOpacity ?? 100) / 100).toFixed(2)};
      --pf-accent-opacity: ${((data.settings.accentOpacity ?? 100) / 100).toFixed(2)};
      --pf-image-opacity: ${((data.settings.imageOpacity ?? 100) / 100).toFixed(2)};
    }
    article, .pf-card { opacity: var(--pf-card-opacity, 1); }
    img { opacity: var(--pf-image-opacity, 1); }
    a[style*="background-color"], button[style*="background-color"], div[style*="background-color"] {
      opacity: var(--pf-accent-opacity, 1);
    }
  </style>
</head>
<body class="${isDark ? 'red-gradient-canvas text-white' : 'bg-white text-[#3B0A0A]'} antialiased" style="font-family: '${esc(font)}', sans-serif;">
  ${renderedMarkup}
</body>
</html>`;
}
