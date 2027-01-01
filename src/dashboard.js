export const getDashboardHtml = (nonce, prefix = '') => {
  const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta name="theme-color" content="#ffffff" id="theme-color-meta">
	<title>VibeNVR Telemetry</title>
	<link rel="icon" type="image/svg+xml" href="${prefix}/favicon.svg">
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap" rel="stylesheet">
	<script src="https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js" nonce="${nonce}" integrity="sha384-jb8JQMbMoBUzgWatfe6COACi2ljcDdZQ2OxczGA3bGNeWe+6DChMTBJemed7ZnvJ" crossorigin="anonymous"></script>
	<script src="https://cdn.jsdelivr.net/npm/chartjs-chart-geo@4.3.6/build/index.umd.min.js" nonce="${nonce}" integrity="sha384-EW6qTcZh7bPyECHRcIzVvefbUO37nGjPkmDFEdcdAe7ex44EjBA0GWnoleczHbC/" crossorigin="anonymous"></script>
	<script nonce="${nonce}" type="module" src="https://cdn.jsdelivr.net/npm/ionicons@7.4.0/dist/ionicons/ionicons.esm.js" integrity="sha384-ka/QOj1/87D5umY1GYq4GS0y8e8vwy0Wj0BKvxJTWpNFUIarDm645Kvr8QaxM3jy" crossorigin="anonymous"></script>
	<script nonce="${nonce}" nomodule src="https://cdn.jsdelivr.net/npm/ionicons@7.4.0/dist/ionicons/ionicons.js" integrity="sha384-I7UNMgUrv6nA6xNHRbytUMytFlugSJWu/Il4VAV+Rhv73j9qaQqjf5IS1w9vHGsD" crossorigin="anonymous"></script>
	<style>
		html { scroll-behavior: smooth; }

		*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

		@font-face {
			font-family: 'Twemoji Country Flags';
			unicode-range: U+1F1E6-1F1FF, U+1F3F4, U+E0062-E0063, U+E0065, U+E0067, U+E006C, U+E006E, U+E0073-E0074, U+E0077, U+E007F;
			src: url('https://cdn.jsdelivr.net/npm/country-flag-emoji-polyfill@0.1/dist/TwemojiCountryFlags.woff2') format('woff2');
		}

		/* === TOKENS === */
		:root {
			color-scheme: light;
			--bg: #f4f6fb;
			--surface: #ffffff;
			--surface2: #f0f2f8;
			--border: #e2e6f0;
			--text: #111827;
			--text-muted: #4b5563;
			--primary: #3b82f6;
			--primary-light: #eff6ff;
			--primary-dark: #1d4ed8;
			--accent: #8b5cf6;
			--success: #047857;
			--err: #dc2626;
			--radius: 16px;
			--shadow: 0 1px 4px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.05);
			--shadow-hover: 0 10px 25px -5px rgba(59, 130, 246, 0.15), 0 8px 10px -6px rgba(59, 130, 246, 0.1);
		}
		.dark {
			color-scheme: dark;
			--bg: #0d1117;
			--surface: #161b22;
			--surface2: #1c2330;
			--border: #21262d;
			--text: #e6edf3;
			--text-muted: #9ca3af;
			--primary: #58a6ff;
			--primary-light: rgba(88,166,255,.1);
			--primary-dark: #1f6feb;
			--accent: #a78bfa;
			--success: #10b981;
			--err: #f87171;
			--shadow: 0 1px 4px rgba(0,0,0,.3), 0 4px 16px rgba(0,0,0,.25);
			--shadow-hover: 0 10px 25px rgba(0,0,0,.5);
		}

		body {
			font-family: 'Geist', 'Twemoji Country Flags', sans-serif;
			background: var(--bg);
			color: var(--text);
			min-height: 100vh;
			transition: background .25s, color .25s;
			padding-bottom: 80px;
		}


		/* Skip Link */
		.skip-link {
			position: absolute;
			top: -100px;
			left: 0;
			background: var(--primary-dark);
			color: #fff;
			padding: 8px 16px;
			z-index: 1000;
			text-decoration: none;
			font-weight: 600;
			font-size: 0.85rem;
			border-radius: 0 0 var(--radius) 0;
			transition: top 0.2s;
		}
		.skip-link:focus {
			top: 0;
			outline: 2px solid var(--primary-dark);
			outline-offset: 2px;
		}

		/* === LAYOUT === */
		.topbar {
			position: sticky;
			top: 0;
			z-index: 100;
			background: var(--surface);
			border-bottom: 1px solid var(--border);
			padding: 0 1.5rem;
			height: 56px;
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
			backdrop-filter: blur(8px);
			transition: background-color .25s, border-color .25s;
		}
		.topbar-brand {
			display: flex;
			align-items: center;
			gap: .6rem;
			text-decoration: none;
			color: var(--text);
			transition: opacity .2s;
		}
		.topbar-brand:hover, .topbar-brand:focus-visible {
			opacity: 0.8;
		}
		.topbar-brand img {
			height: 30px;
			width: auto;
		}
		.topbar-brand span {
			font-weight: 700;
			font-size: 1rem;
			letter-spacing: -.01em;
		}
		.topbar-right {
			display: flex;
			align-items: center;
			gap: .75rem;
		}
		.badge-live {
			display: inline-flex;
			align-items: center;
			gap: .4rem;
			font-size: .7rem;
			font-weight: 600;
			color: var(--success);
			background: color-mix(in srgb, var(--success) 10%, transparent);
			border: 1px solid color-mix(in srgb, var(--success) 25%, transparent);
			padding: .25rem .65rem;
			border-radius: 99px;
			letter-spacing: .03em;
			text-transform: uppercase;
		}
		.badge-live .dot {
			width: 6px; height: 6px;
			border-radius: 50%;
			background: var(--success);
			animation: pulse 2s infinite;
		}
		@keyframes pulse {
			0%,100% { opacity: 1; }
			50% { opacity: .4; }
		}
		@keyframes fadeInUp {
			from { opacity: 0; transform: translateY(20px); }
			to { opacity: 1; transform: translateY(0); }
		}
		.theme-btn {
			cursor: pointer;
			border: 1px solid var(--border);
			background: var(--surface2);
			border-radius: 99px;
			height: 34px;
			padding: 0 .9rem;
			display: inline-flex; align-items: center; gap: .4rem;
			color: var(--text-muted);
			font-size: .78rem;
			font-weight: 500;
			transition: all .2s, transform .2s;
			white-space: nowrap;
		}
		.theme-btn:hover, .theme-btn:focus-visible { color: var(--primary); border-color: var(--primary); background: var(--primary-light); }
		.theme-btn:active { transform: scale(0.96); }

		.shortcut-key {
			display: none;
			padding: 0.1rem 0.35rem;
			font-size: 0.65rem;
			font-family: var(--font-mono, monospace);
			font-weight: 600;
			border: 1px solid var(--border);
			border-radius: 4px;
			color: var(--text-muted);
		}
		@media (min-width: 768px) {
			.shortcut-key { display: inline-block; }
		}

		/* Focus States for Accessibility */
		main:focus-visible {
			outline: 2px solid var(--primary);
			outline-offset: 2px;
		}

	:focus-visible {
			outline: 2px solid var(--primary);
			outline-offset: 2px;
		}

		.main { padding: 1.5rem; max-width: 1320px; margin: 0 auto; }

		.page-title {
			margin-bottom: 1.5rem;
		}
		.page-title h1 { font-size: 1.5rem; font-weight: 700; letter-spacing: -.02em; }
		.page-title p { color: var(--text-muted); font-size: .85rem; margin-top: .25rem; }

		/* === CARDS === */
		.card {
			background: var(--surface);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			padding: 1.2rem 1.4rem;
			box-shadow: var(--shadow);
			transition: border-color .25s, box-shadow .25s, background-color .25s, transform .25s;
		}
		.card:hover, .card:focus-visible { border-color: var(--primary); box-shadow: var(--shadow-hover); transform: translateY(-4px); }
		.card[title] { cursor: help; }

		/* === KPI GRID === */
		.kpi-grid {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: 1rem;
			margin-bottom: 1.5rem;
		}
		@media (max-width: 1024px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
		@media (max-width: 640px) { .kpi-grid { grid-template-columns: 1fr; } }
		.kpi-card {
			background: var(--surface);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			padding: 1.1rem 1.25rem;
			box-shadow: var(--shadow);
			transition: border-color .25s, box-shadow .25s, transform .25s, background-color .25s;
			position: relative;
			overflow: hidden;
		}
		.kpi-card::before {
			content: '';
			position: absolute;
			top: 0; left: 0; right: 0;
			height: 3px;
			background: linear-gradient(90deg, var(--primary), var(--accent));
			opacity: 0;
			transition: opacity .2s;
		}
		.kpi-card:hover::before, .kpi-card:focus-visible::before { opacity: 1; }
		.kpi-card:hover, .kpi-card:focus-visible { border-color: var(--primary); box-shadow: var(--shadow-hover); transform: translateY(-4px); }
		.kpi-card[title] { cursor: help; }
		.kpi-label { 
font-size: .75rem; 
font-weight: 600; 
color: var(--text-muted); 
text-transform: uppercase; 
letter-spacing: .05em; 
margin-bottom: .8rem;
display: flex;
align-items: flex-start;
gap: .5rem;
}
		.kpi-label svg {
			stroke: var(--primary);
			filter: drop-shadow(0 0 2px var(--primary-light));
		}
		.kpi-value {
			font-size: 2.2rem;
			font-weight: 800;
			color: var(--text);
			line-height: 1;
			letter-spacing: -.02em;
		}
		.kpi-value.accent { color: var(--primary); }
		.kpi-sub { font-size: .72rem; color: var(--text-muted); margin-top: .4rem; }

		/* === CHART GRID === */
		.chart-row { 
			display: grid; gap: 1rem; margin-bottom: 1rem; 
		}
		.chart-row.cols-3 { grid-template-columns: repeat(3, 1fr); }
		.chart-row.cols-2 { grid-template-columns: repeat(2, 1fr); }
		.chart-row.cols-1 { grid-template-columns: 1fr; }
		.chart-title { 
display: grid;
grid-template-columns: max-content 1fr;
column-gap: 0.4rem;
align-items: start;
font-size: .875rem; 
font-weight: 600; 
color: var(--text); 
margin-bottom: 1rem;
line-height: 1.4;
}
		.chart-title svg {
grid-column: 1;
grid-row: 1;
margin-top: 2px;
stroke: var(--primary);
filter: drop-shadow(0 0 2px var(--primary-light));
}
.chart-title span {
grid-column: 2;
font-size: 12px;
font-weight: normal;
color: var(--text-muted);
margin-top: 2px;
}
		.chart-wrap { position: relative; height: 220px; }
		.chart-wrap.tall { height: 260px; }

		/* === AOS (Animate on Scroll) === */
		.aos { 
			opacity: 0; 
			transform: translateY(30px) scale(0.98); 
			filter: blur(4px);
			transition: all 1s cubic-bezier(0.22, 1, 0.36, 1); 
		}
		.aos.in-view { 
			opacity: 1; 
			transform: translateY(0) scale(1); 
			filter: blur(0);
		}

		/* === STATES === */
		.state-box {
			display: flex; flex-direction: column;
			align-items: center; justify-content: center;
			min-height: 300px; gap: 1rem;
			color: var(--text-muted);
		}
		.spinner {
			width: 40px; height: 40px;
			border-radius: 50%;
			border: 3px solid var(--border);
			border-top-color: var(--primary);
			animation: spin .8s linear infinite;
		}
		@keyframes spin { to { transform: rotate(360deg); } }
		.err-box {
			display: none;
			background: color-mix(in srgb, var(--err) 8%, transparent);
			border: 1px solid color-mix(in srgb, var(--err) 30%, transparent);
			color: var(--err);
			border-radius: var(--radius);
			padding: 1rem 1.25rem;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
			margin-bottom: 1.5rem;
		}
		.retry-btn {
			cursor: pointer;
			border: 1px solid color-mix(in srgb, var(--err) 40%, transparent);
			background: transparent;
			border-radius: 8px;
			padding: .3rem .8rem;
			color: var(--err);
			font-size: .8rem;
			white-space: nowrap;
			transition: all .2s, transform .2s;
			display: inline-flex;
			align-items: center;
			gap: 0.35rem;
		}
		.retry-btn:hover, .retry-btn:focus-visible { background: color-mix(in srgb, var(--err) 10%, transparent); }
		.retry-btn:active { transform: scale(0.96); }

		/* Smart Footer CSS (Identical to Site) */
		.smart-footer {
			position: fixed;
			bottom: 0;
			left: 0;
			width: 100%;
			background-color: var(--surface);
			backdrop-filter: blur(12px);
			-webkit-backdrop-filter: blur(12px);
			border-top: 1px solid var(--border);
			box-shadow: 0 -4px 6px -1px rgba(0,0,0,0.05);
			transform: translateY(0);
			transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color .25s, border-color .25s;
			z-index: 100;
			padding: 1rem 0;
		}

		.smart-footer.hidden {
			transform: translateY(100%);
		}

		.smart-footer:focus-within, .smart-footer.hidden:focus-within {
			transform: translateY(0) !important;
		}

		.footer-content {
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: wrap;
			gap: 1rem;
			max-width: 1320px;
			margin: 0 auto;
			padding: 0 1.5rem;
		}

		.footer-logo {
			display: flex;
			align-items: center;
			gap: 0.5rem;
			font-weight: 600;
			color: var(--text);
		}

		.footer-links-site {
			display: flex;
			gap: 1.5rem;
			flex-wrap: wrap;
			justify-content: center;
			align-items: center;
		}

		.footer-link-site {
			color: var(--text-muted);
			font-size: 0.85rem;
			font-weight: 500;
			transition: color 0.2s, transform 0.2s;
			text-decoration: none;
			-webkit-tap-highlight-color: transparent;
		}

		.footer-link-site:hover, .footer-link-site:focus, .footer-link-site:focus-visible {
			color: var(--primary);
		}
		.footer-link-site:active { transform: scale(0.96); }

		.footer-divider {
			color: var(--border);
		}

		.footer-copy {
			font-size: 0.75rem;
			color: var(--text-muted);
			text-align: center;
		}

		@media (max-width: 768px) {
			.footer-content {
				flex-direction: column;
				justify-content: center;
				text-align: center;
				gap: 0.75rem;
			}
			.footer-links-site {
				gap: 1rem;
				justify-content: center;
				width: 100%;
			}
			.footer-divider {
				display: none;
			}
		}

		.footer {
			text-align: center;
			padding: 2rem 1rem;
			font-size: .75rem;
			color: var(--text-muted);
			border-top: 1px solid var(--border);
			margin-top: 1.5rem;
		}

		.footer-links {
			margin-bottom: 1.5rem;
			display: flex;
			justify-content: center;
			gap: 1.2rem;
			align-items: center;
			flex-wrap: wrap;
		}
		.footer-link {
			color: var(--text);
			text-decoration: none;
			display: flex;
			align-items: center;
			gap: 0.5rem;
			padding: 0.5rem 1.1rem;
			border-radius: 8px;
			border: 1px solid var(--border);
			background: var(--surface);
			transition: all 0.2s, transform 0.2s;
			font-size: 0.8rem;
			font-weight: 500;
		}
		.github-badge {
			background: var(--primary-dark);
			color: #fff;
			padding: 0.1rem 0.45rem;
			border-radius: 12px;
			font-size: 0.75rem;
			font-weight: 700;
			margin-left: 0.2rem;
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}
		.footer-link:hover, .footer-link:focus-visible {
			border-color: var(--primary);
			color: var(--primary);
			background: var(--primary-light);
			box-shadow: 0 2px 8px rgba(0,0,0,0.05);
		}
		.dark .footer-link:hover, .dark .footer-link:focus-visible {
			box-shadow: 0 2px 8px rgba(0,0,0,0.2);
		}
		.footer-link:active { transform: scale(0.96); }

		@media (max-width: 900px) {
			.chart-row.cols-3 { grid-template-columns: repeat(2, 1fr); }
		}
		@media (max-width: 600px) {
			.main { padding: 0.75rem; }
			.card { padding: 1rem; }
			.kpi-card { padding: 0.8rem; }
.kpi-value { font-size: 1.75rem; }
.kpi-label { font-size: 0.7rem; }
			.chart-row.cols-3, .chart-row.cols-2 { grid-template-columns: 1fr; }
			.kpi-grid { grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
		}

		/* Respect user preference for reduced motion */
		@media (prefers-reduced-motion: reduce) {
			*, *::before, *::after {
				animation-duration: 0.01ms !important;
				animation-iteration-count: 1 !important;
				transition-duration: 0.01ms !important;
				scroll-behavior: auto !important;
			}
		}

		.sr-only {
			position: absolute;
			width: 1px;
			height: 1px;
			padding: 0;
			margin: -1px;
			overflow: hidden;
			clip: rect(0, 0, 0, 0);
			white-space: nowrap;
			border-width: 0;
		}
	</style>

	<script nonce="${nonce}">
		// ⚡ Bolt: Eagerly fetch API stats to parallelize with Chart.js library downloads
		window.__apiStatsPromise = fetch('${prefix}/api/stats', {
			signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
		});
		window.__apiStatsPromise.catch(() => {}); // Suppress unhandled rejection warning
	</script>
</head>
<body>
<a href="#main-content" class="skip-link">Skip to main content</a>

<!-- TOP BAR -->
<header class="topbar">
	<a class="topbar-brand" href="https://github.com/spupuz/VibeNVR" target="_blank" rel="noopener noreferrer" aria-label="VibeNVR on GitHub (opens in a new tab)">

		<img id="logo-img" src="${prefix}/assets/logo-dark" alt="" aria-hidden="true">
			<span>VibeNVR Telemetry</span>
	</a>
	<div class="topbar-right">
		<div class="badge-live" aria-label="Live status" role="status"><span class="dot" aria-hidden="true"></span> <span aria-hidden="true">Live</span></div>
		<button type="button" class="theme-btn" id="theme-toggle" title="Toggle theme" aria-label="Theme: Follow System" aria-keyshortcuts="T">
			<svg aria-hidden="true" id="icon-sun" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>
			<svg aria-hidden="true" id="icon-moon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
			<svg aria-hidden="true" id="icon-system" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
			<span id="theme-label">System</span>
			<kbd class="shortcut-key" aria-hidden="true">T</kbd>
		</button>
	</div>
</header>

<!-- MAIN CONTENT -->
<main id="main-content" class="main" tabindex="-1">
	<div class="page-title">
		<h1>Usage Dashboard</h1>
		<p>Anonymous aggregate statistics from active VibeNVR installations <span aria-hidden="true">·</span> Last 30 days</p>
	</div>

	<!-- Error -->
	<div class="err-box" id="error-msg" role="alert" aria-live="assertive" aria-atomic="true">
		<!-- 🛡️ Sentinel: Obfuscate backend configuration failures to prevent information disclosure -->
		<span style="display: flex; align-items: center; gap: 0.5rem;"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>Failed to load telemetry data. Please try again later.</span>
		<button type="button" class="retry-btn" id="retry-btn" aria-label="Retry loading telemetry data" aria-keyshortcuts="R">
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
			Retry
			<kbd class="shortcut-key" aria-hidden="true">R</kbd>
		</button>
	</div>

	<!-- Loading -->
	<div class="state-box" id="loader" role="status" aria-live="polite">
		<div class="spinner" aria-hidden="true"></div>
		<span>Loading telemetry…</span>
	</div>

	<!-- Record Count Disclaimer & External Links -->
	<div style="margin-bottom: 1.25rem; font-size: 0.85rem; font-weight: 500; color: var(--text-muted); display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
		<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>Note: Only VibeNVR installations with active telemetry enabled are counted in these statistics.
	</div>
	
	<div class="footer-links">
		<a href="https://spupuz.github.io/vibe-nvr-site/" target="_blank" rel="noopener noreferrer" class="footer-link">

			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
				Website<span class="sr-only"> (opens in a new tab)</span>
		</a>
		<a href="https://github.com/spupuz/VibeNVR" target="_blank" rel="noopener noreferrer" class="footer-link">

			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
				GitHub <span class="github-badge"><span class="sr-only">stars </span><span id="header-github-stars">-</span></span><span class="sr-only"> (opens in a new tab)</span>
		</a>
		<a href="https://hub.docker.com/r/spupuz/vibenvr-backend" target="_blank" rel="noopener noreferrer" class="footer-link">

			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12.5c0-.3-.2-.5-.5-.5h-1.6c-.2-1-.7-1.9-1.4-2.6l.5-.8c.2-.3.1-.6-.2-.8l-1.2-.7c-.3-.2-.6-.1-.8.2l-.4.7H4c-.6 0-1 .4-1 1v4c0 3.9 3.1 7 7 7h2c3.9 0 7-3.1 7-7v-.2h2.5c.3 0 .5-.2.5-.3z"></path><rect x="6" y="7" width="2.5" height="2.5"></rect><rect x="9.5" y="7" width="2.5" height="2.5"></rect><rect x="13" y="7" width="2.5" height="2.5"></rect><rect x="9.5" y="3.5" width="2.5" height="2.5"></rect></svg>
				Docker <span class="github-badge"><span class="sr-only">pulls </span><span id="header-docker-pulls">-</span></span><span class="sr-only"> (opens in a new tab)</span>
		</a>
		<a href="https://github.com/spupuz/VibeNVR/releases/latest" target="_blank" rel="noopener noreferrer" class="footer-link">

			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
				Latest Version<span class="sr-only"> (opens in a new tab)</span>
		</a>
		<a href="https://www.buymeacoffee.com/spupuz" target="_blank" rel="noopener noreferrer" class="footer-link">

			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
				Buy Me A Coffee<span class="sr-only"> (opens in a new tab)</span>
		</a>
	</div>

	<!-- Dashboard -->
	<div id="dashboard" style="display:none">

		<!-- KPIs -->
		<div class="kpi-grid">
			<div class="kpi-card" tabindex="0" role="region" aria-label="Number of unique VibeNVR instances that have pinged the telemetry server in the last 30 days." title="Number of unique VibeNVR instances that have pinged the telemetry server in the last 30 days.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> Active Installs</div>
				<div class="kpi-value" id="kpi-active">-</div>
				<div class="kpi-sub">Last 30 days</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of unique VibeNVR instances seen since the project started." title="Total number of unique VibeNVR instances seen since the project started.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg> Total Installs</div>
				<div class="kpi-value" id="kpi-total">-</div>
				<div class="kpi-sub">All time distinct</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of unique countries seen across all active installations." title="Total number of unique countries seen across all active installations.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg> Active Countries</div>
				<div class="kpi-value" id="kpi-countries">-</div>
				<div class="kpi-sub">Last 30 days</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of security cameras configured across all currently active instances." title="Total number of security cameras configured across all currently active instances.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg> Cameras</div>
				<div class="kpi-value" id="kpi-cameras">-</div>
				<div class="kpi-sub">Managed across active</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Snapshot of total events currently stored across all active NVR databases." title="Snapshot of total events currently stored across all active NVR databases.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> Stored Events Volume</div>
				<div class="kpi-value" id="kpi-events">-</div>
				<div class="kpi-sub">Total cumulative across active NVRs</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of camera groups created across all currently active instances to organize views." title="Total number of camera groups created across all currently active instances to organize views.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg> Groups</div>
				<div class="kpi-value" id="kpi-groups">-</div>
				<div class="kpi-sub">Total across active</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Number of active instances currently utilizing Hardware Acceleration (GPU) for video decoding." title="Number of active instances currently utilizing Hardware Acceleration (GPU) for video decoding.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M15 2v2"/><path d="M9 2v2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M15 20v2"/><path d="M9 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/></svg> GPU Accel</div>
				<div class="kpi-value" id="kpi-gpu">-</div>
				<div class="kpi-sub">Instances with HW accel</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Number of active instances that have configured at least one external notification service (Email, Telegram, Webhook)." title="Number of active instances that have configured at least one external notification service (Email, Telegram, Webhook).">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg> Notifications</div>
				<div class="kpi-value" id="kpi-notifications">-</div>
				<div class="kpi-sub">Instances w/ webhooks/email/telegram</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of cameras across all active instances that have AI object detection explicitly enabled." title="Total number of cameras across all active instances that have AI object detection explicitly enabled.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M15 2v2"/><path d="M9 2v2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M15 20v2"/><path d="M9 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/></svg> AI Cameras</div>
				<div class="kpi-value" id="kpi-ai">-</div>
				<div class="kpi-sub">Cameras with AI enabled</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Number of active instances that are currently connected to an MQTT broker (e.g., Home Assistant)." title="Number of active instances that are currently connected to an MQTT broker (e.g., Home Assistant).">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg> MQTT Active</div>
				<div class="kpi-value" id="kpi-mqtt">-</div>
				<div class="kpi-sub">Instances with MQTT enabled</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of cameras connected using the ONVIF protocol for PTZ and advanced features." title="Total number of cameras connected using the ONVIF protocol for PTZ and advanced features.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> ONVIF Devices</div>
				<div class="kpi-value" id="kpi-onvif">-</div>
				<div class="kpi-sub">Total ONVIF cameras</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of cameras utilizing a lower-resolution sub-stream for optimized UI viewing." title="Total number of cameras utilizing a lower-resolution sub-stream for optimized UI viewing.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Sub-streams</div>
				<div class="kpi-value" id="kpi-substreams">-</div>
				<div class="kpi-sub">Cameras with sub-streams</div>
			</div>
		</div>

		<!-- Row 0: World Map -->
		<div class="chart-row cols-1">
			<div class="card" tabindex="0" role="region" aria-label="Geographic distribution of active instances based on IP address geolocation." title="Geographic distribution of active instances based on IP address geolocation.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg> Map: Installations by Country
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Geographic distribution based on IP address geolocation <span aria-hidden="true">—</span> IPs are not collected or stored, they are strictly filtered by Cloudflare <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:340px"><canvas id="chart-worldmap" role="img" aria-label="Geographic distribution of active instances by country map chart">Geographic distribution of active instances by country map chart.</canvas></div>
			</div>
		</div>

		<!-- Row 0.6: Consistent Countries Leaderboard & Daily Country Pings (24h) -->
		<div class="chart-row cols-2">
			<div class="card" tabindex="0" role="region" aria-label="List of most consistently active countries over the last 30 days." title="List of most consistently active countries over the last 30 days.">
				<div class="chart-title" id="consistent-countries-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Consistent Active Countries
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Top 10 leaderboard <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:340px; overflow-y: auto; margin-top: 1rem;" tabindex="0" role="region" aria-labelledby="consistent-countries-title">
					<table style="width: 100%; border-collapse: collapse; font-size: 0.9rem;">
						<caption class="sr-only">Most consistently active countries over the last 30 days</caption>
						<thead class="sr-only">
							<tr>
								<th scope="col">Country</th>
								<th scope="col">Installs</th>
							</tr>
						</thead>
						<tbody id="leaderboard-countries">
							<!-- Injected via JS -->
						</tbody>
					</table>
				</div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Daily active installs per country over the last 24h vs previous 24h." title="Daily active installs per country over the last 24h vs previous 24h.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="16" y1="20" x2="16" y2="4"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></svg> Recent Active Countries (24h)
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Installs pinging <span aria-hidden="true">•</span> <strong>Last 24h</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:340px"><canvas id="chart-recent-countries" role="img" aria-label="Daily active installs per country over the last 24 hours bar chart">Daily active installs per country over the last 24 hours bar chart.</canvas></div>
			</div>
		</div>

		<!-- Row 0b: Activity Trend -->
		<div class="chart-row cols-1">
			<div class="card" tabindex="0" role="region" aria-label="Tracks the daily number of active instances (Unique IDs) and the total telemetry pings received." title="Tracks the daily number of active instances (Unique IDs) and the total telemetry pings received.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> Activity Trend (Last 30 Days)
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Daily number of active instances and total telemetry pings received <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:300px"><canvas id="chart-activity" role="img" aria-label="Daily number of active instances and total telemetry pings received trend chart">Daily active instances and total telemetry pings trend chart.</canvas></div>
			</div>
		</div>

		<!-- Row 0c: Events Trend -->
		<div class="chart-row cols-1">
			<div class="card" tabindex="0" role="region" aria-label="Daily trend of stored events across all active NVR databases." title="Daily trend of stored events across all active NVR databases.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> Stored Events Volume Trend (Last 30 Days)
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Sum of daily snapshots. Fluctuations caused by NVR retention & offline instances <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:300px"><canvas id="chart-events" role="img" aria-label="Stored events volume trend over the last 30 days line chart">Stored events volume trend over the last 30 days line chart.</canvas></div>
			</div>
		</div>

		<!-- Row 0c: Motion Engines -->
		<div class="chart-row cols-1">
			<div class="card" tabindex="0" role="region" aria-label="Breakdown of the software engines used for motion detection (OpenCV, AI, ONVIF) across all cameras." title="Breakdown of the software engines used for motion detection (OpenCV, AI, ONVIF) across all cameras.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9-9a9 9 0 0 1-9 9m9-9V3m0 18a9 9 0 0 1-9-9"/></svg> Motion Detection Engines Distribution
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Breakdown of software engines used for motion detection across all cameras <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap" style="height:300px"><canvas id="chart-motion-engines" role="img" aria-label="Motion detection engines distribution doughnut chart">Motion detection engines distribution doughnut chart.</canvas></div>
			</div>
		</div>

		<!-- Row 1: Cameras + Groups distribution -->
		<div class="chart-row cols-2">
			<div class="card" tabindex="0" role="region" aria-label="Distribution showing how many cameras users typically connect to a single VibeNVR instance." title="Distribution showing how many cameras users typically connect to a single VibeNVR instance.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg> Cameras per Instance
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(How many cameras users typically connect per instance <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-cameras-dist" role="img" aria-label="Cameras per instance distribution bar chart">Cameras per instance distribution bar chart.</canvas></div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Distribution showing how many camera groups users typically create per instance." title="Distribution showing how many camera groups users typically create per instance.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg> Groups per Instance
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(How many camera groups users typically create per instance <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-groups-dist" role="img" aria-label="Camera groups per instance distribution bar chart">Camera groups per instance distribution bar chart.</canvas></div>
			</div>
		</div>

		<!-- Row 2: Versions + Version Share + RAM -->
		<div class="chart-row cols-3">
			<div class="card" tabindex="0" role="region" aria-label="Distribution of the VibeNVR server versions currently running in active installations." title="Distribution of the VibeNVR server versions currently running in active installations.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg> Active Versions
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Distribution of currently running server versions <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-versions" role="img" aria-label="Currently running server versions distribution bar chart">Currently running server versions distribution bar chart.</canvas></div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Market share of active versions." title="Market share of active versions.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z"/></svg> Version Share
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Percentage of users <span aria-hidden="true">•</span> <strong>Last 24h</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-versions-pie" role="img" aria-label="Version market share doughnut chart">Version market share doughnut chart.</canvas></div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Total system RAM capacity of the host machines running VibeNVR." title="Total system RAM capacity of the host machines running VibeNVR.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg> RAM Capacity
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Total system RAM capacity of host machines <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-ram" role="img" aria-label="Host machines total RAM capacity distribution bar chart">Host machines total RAM capacity distribution bar chart.</canvas></div>
			</div>
		</div>

		<!-- Row 3: CPU Models + CPU Cores -->
		<div class="chart-row cols-2">
			<div class="card" tabindex="0" role="region" aria-label="Most common host CPU models powering VibeNVR installations." title="Most common host CPU models powering VibeNVR installations.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M15 2v2"/><path d="M9 2v2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M15 20v2"/><path d="M9 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/></svg> CPU Models
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Most common host CPU models powering installations <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap tall"><canvas id="chart-cpu-models" role="img" aria-label="Most common host CPU models distribution bar chart"></canvas></div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Distribution of total available CPU cores on the host machines." title="Distribution of total available CPU cores on the host machines.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M15 2v2"/><path d="M9 2v2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M15 20v2"/><path d="M9 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/></svg> CPU Core Counts
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Distribution of total available CPU cores <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap tall"><canvas id="chart-cpu-cores" role="img" aria-label="Total available CPU cores distribution bar chart"></canvas></div>
			</div>
		</div>

		<!-- Row 4: CPU Architecture -->
		<div class="chart-row cols-1" style="margin-top: 1rem;">
			<div class="card" tabindex="0" role="region" aria-label="Breakdown of host CPU architectures running VibeNVR." title="Breakdown of host CPU architectures running VibeNVR.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M15 2v2"/><path d="M9 2v2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M15 20v2"/><path d="M9 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/></svg> CPU Architecture
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(<strong>Last 30 Days</strong> vs <strong>Last 24h</strong>)</span>
				</div>
				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; height: 250px;">
					<div class="chart-wrap" style="height: 100%;"><canvas id="chart-arch" role="img" aria-label="Host CPU architecture breakdown doughnut chart over the last 30 days"></canvas></div>
					<div class="chart-wrap" style="height: 100%;"><canvas id="chart-arch-24h" role="img" aria-label="Host CPU architecture breakdown doughnut chart over the last 24 hours"></canvas></div>
				</div>
			</div>
		</div>

		<!-- Divider & Site Section -->
		<div style="margin: 3rem 0; border-top: 1px dashed var(--border);"></div>
		<div class="page-title" style="margin-top: 2rem;">
			<h2 style="font-size: 1.25rem; font-weight: 700;">Website Analytics</h2>
			<p>Traffic to VibeNVR-site</p>
		</div>
		
		<!-- Site KPIs -->
		<div class="kpi-grid" style="margin-bottom: 1.5rem;">
			<div class="kpi-card" tabindex="0" role="region" aria-label="Number of unique visitors to the VibeNVR website in the last 30 days." title="Number of unique visitors to the VibeNVR website in the last 30 days.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> Unique Visitors</div>
				<div class="kpi-value" id="kpi-site-visitors-30d">-</div>
				<div class="kpi-sub">Last 30 days</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of unique visitors seen on the VibeNVR website since monitoring started." title="Total number of unique visitors seen on the VibeNVR website since monitoring started.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> Unique Visitors</div>
				<div class="kpi-value" id="kpi-site-visitors-alltime">-</div>
				<div class="kpi-sub">All-time distinct</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of page loads/views on the VibeNVR website in the last 30 days." title="Total number of page loads/views on the VibeNVR website in the last 30 days.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> Total Pageviews</div>
				<div class="kpi-value" id="kpi-site-pageviews-30d">-</div>
				<div class="kpi-sub">Pageviews (30d)</div>
			</div>
			<div class="kpi-card" tabindex="0" role="region" aria-label="Total number of page loads/views on the VibeNVR website since monitoring started." title="Total number of page loads/views on the VibeNVR website since monitoring started.">
				<div class="kpi-label"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg> Total Pageviews</div>
				<div class="kpi-value" id="kpi-site-pageviews-alltime">-</div>
				<div class="kpi-sub">Pageviews (All-time)</div>
			</div>
		</div>

		<!-- Row 5: Site Activity + Site Worldmap -->
		<div class="chart-row cols-2">
			<div class="card" tabindex="0" role="region" aria-label="Daily trend of unique visitors and pageviews for the VibeNVR website over the last 30 days." title="Daily trend of unique visitors and pageviews for the VibeNVR website over the last 30 days.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> Site Activity Trend
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Daily trend of unique visitors and pageviews <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-site-activity" role="img" aria-label="Daily trend of unique visitors and pageviews for the website over the last 30 days chart"></canvas></div>
			</div>
			<div class="card" tabindex="0" role="region" aria-label="Geographic distribution of visitors to the VibeNVR website." title="Geographic distribution of visitors to the VibeNVR website.">
				<div class="chart-title">
					<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg> Site Visitors by Country
					<span style="font-size: 12px; font-weight: normal; color: var(--text-muted); margin-top: 4px;">(Geographic distribution of site visitors <span aria-hidden="true">•</span> <strong>Last 30 Days</strong>)</span>
				</div>
				<div class="chart-wrap"><canvas id="chart-site-worldmap" role="img" aria-label="Geographic distribution of website visitors by country map chart"></canvas></div>
			</div>
		</div>
	<div style="text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 100px; padding: 2rem;">
		Powered by Cloudflare Workers Analytics Engine <span aria-hidden="true">·</span> No IP addresses or personal data stored <span aria-hidden="true">·</span>
		All metrics are anonymous aggregate counts
	</div>
</main>
	<footer id="smart-footer" class="smart-footer">
		<div class="footer-content">
			<div class="footer-logo">
				<ion-icon name="videocam" aria-hidden="true"></ion-icon> VibeNVR
			</div>
			
			<div class="footer-links-site">
				<a href="https://github.com/spupuz/VibeNVR" target="_blank" rel="noopener noreferrer" class="footer-link-site">GitHub<span class="sr-only"> (opens in a new tab)</span></a>
				<a href="https://github.com/spupuz/VibeNVR/issues" target="_blank" rel="noopener noreferrer" class="footer-link-site">Issues<span class="sr-only"> (opens in a new tab)</span></a>
				<a href="https://github.com/spupuz/VibeNVR/discussions" target="_blank" rel="noopener noreferrer" class="footer-link-site">Discussions<span class="sr-only"> (opens in a new tab)</span></a>
				<span class="footer-divider" aria-hidden="true">|</span>
				<a href="https://github.com/spupuz/VibeNVR/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="footer-link-site">License<span class="sr-only"> (opens in a new tab)</span></a>
				<a href="https://spupuz.github.io/vibe-nvr-site/docs/Telemetry/" target="_blank" rel="noopener noreferrer" class="footer-link-site">Privacy & Telemetry<span class="sr-only"> (opens in a new tab)</span></a>
			</div>

			<div class="footer-copy">
				&copy; 2026 Alessandro Belloni.<br>
				<div style="margin-top: 0.5rem; font-size: 0.8rem; font-family: monospace; color: var(--text-muted);">
					telemetry version <span id="telemetry-version">v1.37.68</span>
				</div>
			</div>
		</div>
	</footer>

<script nonce="${nonce}">
	(async function fetchVersions() {
		const telEl = document.getElementById('telemetry-version');
		let cached = null;
		try {
			cached = sessionStorage.getItem('vnvr_telemetry_version');
		} catch (e) {}
		if (cached && telEl) {
			telEl.textContent = cached;
			return;
		}
		try {
			const telRes = await fetch('https://api.github.com/repos/spupuz/vibenvr-telemetry-worker/releases/latest', {
				signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
			});
			if (!telRes.ok) throw new Error('HTTP ' + telRes.status);
			const telData = await telRes.json();
			if (telEl && telData && telData.tag_name) {
				telEl.textContent = telData.tag_name;
				try {
					sessionStorage.setItem('vnvr_telemetry_version', telData.tag_name);
				} catch (e) {}
			}
		} catch (err) {
			console.warn('Could not refresh telemetry version from GitHub, using default:', err.message || err);
		}
	})();

	(function() {
		let scrollTimeout;
		let isTicking = false;
		let cachedFooter = null;

		window.addEventListener('scroll', () => {
			if (!isTicking) {
				window.requestAnimationFrame(() => {
					if (!cachedFooter) cachedFooter = document.getElementById('smart-footer');
					if (cachedFooter) {
						if (window.scrollY > 50) {
							cachedFooter.classList.add('hidden');
						} else {
							cachedFooter.classList.remove('hidden');
						}

						clearTimeout(scrollTimeout);
						scrollTimeout = setTimeout(() => {
							cachedFooter.classList.remove('hidden');
						}, 400);
					}
					isTicking = false;
				});
				isTicking = true;
			}
		});
	})();
</script>

<script nonce="${nonce}">
	// ─── STATE (declared before IIFE to avoid TDZ) ───────────────────────────
	let charts = Object.create(null);
	let lastData = null;

	// 🎨 Palette: Ensure Chart.js uses the 'Geist' font family for consistent typography
	Chart.defaults.font.family = 'Geist';

	// ⚡ Bolt: Cache the Promise itself so fetching/parsing only happens exactly once,
	// and multiple calls to render() can simply await it without redundant logic.
	const cachedCountriesPromise = fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json', {
		signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
	})
		.then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r; })
		.then(r => r.json())
		.then(worldData => ChartGeo.topojson.feature(worldData, worldData.objects.countries).features);
	cachedCountriesPromise.catch(() => {}); // Suppress uncaught promise rejection warning

	// ⚡ Bolt: Cache NumberFormat instance to prevent instantiating new formatters in loops
	const numberFormatter = new Intl.NumberFormat();

	// ⚡ Bolt: Cache DateTimeFormat instance to prevent instantiating new formatters in loops
	const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });

	// ⚡ Bolt: Fetch GitHub stars once on load and cache in localStorage (1 hour TTL) to prevent 403 API rate limit errors
	(function fetchGitHubStars() {
		const el = document.getElementById('header-github-stars');
		const CACHE_KEY = 'vnvr_github_stars';
		const CACHE_TTL = 3600000; // 1 hour
		try {
			const cached = localStorage.getItem(CACHE_KEY);
			if (cached) {
				const parsed = JSON.parse(cached);
				if (parsed && typeof parsed.count === 'number' && (Date.now() - parsed.ts) < CACHE_TTL) {
					if (el) el.textContent = numberFormatter.format(parsed.count);
					return;
				}
			}
		} catch (e) {}

		fetch('https://api.github.com/repos/spupuz/VibeNVR', {
			signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
		})
			.then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r; })
			.then(r => r.json())
			.then(repo => {
				const currentStars = repo.stargazers_count || 0;
				if (el) animateValue(el, 0, currentStars, 1500);
				try {
					localStorage.setItem(CACHE_KEY, JSON.stringify({ count: currentStars, ts: Date.now() }));
				} catch (e) {}
			}).catch(e => {
				// Fallback to stale cached stars if available on rate limit or network error
				try {
					const stale = localStorage.getItem(CACHE_KEY);
					if (stale && el) {
						const parsed = JSON.parse(stale);
						if (parsed && typeof parsed.count === 'number') {
							el.textContent = numberFormatter.format(parsed.count);
							return;
						}
					}
				} catch (err) {}
				console.warn('Could not fetch GitHub stars, keeping default:', e.message || e);
			});
	})();

	// Fetch Docker Hub pulls via worker proxy and cache in localStorage (1 hour TTL)
	(function fetchDockerPulls() {
		const el = document.getElementById('header-docker-pulls');
		const CACHE_KEY = 'vnvr_docker_pulls';
		const CACHE_TTL = 3600000; // 1 hour
		try {
			const cached = localStorage.getItem(CACHE_KEY);
			if (cached) {
				const parsed = JSON.parse(cached);
				if (parsed && (Date.now() - parsed.ts) < CACHE_TTL) {
					if (typeof parsed.count === 'number') {
						if (el) el.textContent = numberFormatter.format(parsed.count);
						return;
					}
					if (typeof parsed.display === 'string' && parsed.display) {
						if (el) el.textContent = parsed.display;
						return;
					}
				}
			}
		} catch (e) {}

		fetch('${prefix}/api/docker-pulls', {
			signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
		})
			.then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r; })
			.then(r => r.json())
			.then(data => {
				if (typeof data.pull_count === 'number') {
					if (el) animateValue(el, 0, data.pull_count, 1500);
					try {
						localStorage.setItem(CACHE_KEY, JSON.stringify({ count: data.pull_count, ts: Date.now() }));
					} catch (e) {}
				} else if (typeof data.display === 'string' && data.display) {
					if (el) el.textContent = data.display;
					try {
						localStorage.setItem(CACHE_KEY, JSON.stringify({ display: data.display, ts: Date.now() }));
					} catch (e) {}
				}
			}).catch(e => {
				try {
					const stale = localStorage.getItem(CACHE_KEY);
					if (stale && el) {
						const parsed = JSON.parse(stale);
						if (parsed && typeof parsed.count === 'number') {
							el.textContent = numberFormatter.format(parsed.count);
							return;
						}
						if (parsed && typeof parsed.display === 'string' && parsed.display) {
							el.textContent = parsed.display;
							return;
						}
					}
				} catch (err) {}
				console.warn('Could not fetch Docker pulls, keeping default:', e.message || e);
			});
	})();

	// ⚡ Bolt: Cache matchMedia evaluation outside the hot animation loop to prevent redundant CSSOM querying and object allocation
	const prefersReducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
	const prefersDarkTheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

	function animateValue(obj, start, end, duration) {
		if (prefersReducedMotion && prefersReducedMotion.matches) {
			obj.textContent = numberFormatter.format(end);
			return;
		}
		let startTimestamp = null;
		const step = (timestamp) => {
			if (!startTimestamp) startTimestamp = timestamp;
			const progress = Math.min((timestamp - startTimestamp) / duration, 1);
			// Ease-out expo function for a smoother finish
			const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
			obj.textContent = numberFormatter.format(Math.floor(easeOut * (end - start) + start));
			if (progress < 1) {
				window.requestAnimationFrame(step);
			} else {
				obj.textContent = numberFormatter.format(end);
			}
		};
		window.requestAnimationFrame(step);
	}

	// ─── THEME ───────────────────────────────────────────────────────────────
	const LOGO_DARK  = '${prefix}/assets/logo-dark';
	const LOGO_LIGHT = '${prefix}/assets/logo-light';

	let currentThemeSetting = 'system';

	function applyTheme(setting) {
		currentThemeSetting = setting;
		const prefersDark = prefersDarkTheme && prefersDarkTheme.matches;
		const isDark = setting === 'dark' || (setting === 'system' && prefersDark);

		document.documentElement.classList.toggle('dark', isDark);
		const themeMeta = document.getElementById('theme-color-meta');
		if (themeMeta) themeMeta.content = isDark ? '#161b22' : '#ffffff';
		if (!applyTheme.els) {
			applyTheme.els = {
				logo: document.getElementById('logo-img'),
				sun: document.getElementById('icon-sun'),
				moon: document.getElementById('icon-moon'),
				system: document.getElementById('icon-system'),
				lbl: document.getElementById('theme-label'),
				btn: document.getElementById('theme-toggle'),
			};
		}
		const { logo, sun, moon, system, lbl, btn } = applyTheme.els;

		if (logo) logo.src = isDark ? LOGO_DARK : LOGO_LIGHT;
		if (sun) sun.style.display = setting === 'light' ? 'block' : 'none';
		if (moon) moon.style.display = setting === 'dark' ? 'block' : 'none';
		if (system) system.style.display = setting === 'system' ? 'block' : 'none';

		const nextMode = setting === 'system' ? 'light' : (setting === 'light' ? 'dark' : 'system');
		const nextLabel = setting === 'system' ? 'Light' : (setting === 'light' ? 'Dark' : 'Follow System');
		const currentLabel = setting === 'system' ? 'System' : (setting === 'light' ? 'Light' : 'Dark');

		if (lbl) lbl.textContent = currentLabel;
		if (btn) {
			btn.title = 'Theme: ' + currentLabel + ' (Click for ' + nextLabel + ', or press T)';
			btn.setAttribute('aria-label', 'Theme: ' + currentLabel + '. Switch to ' + nextLabel);
		btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
		}
		localStorage.setItem('vnvr-theme', setting);
		if (lastData) renderChartsIfReady();
	}

	function toggleTheme() {
		const next = currentThemeSetting === 'system' ? 'light' : (currentThemeSetting === 'light' ? 'dark' : 'system');
		applyTheme(next);
	}

	// Init theme from localStorage or system preference
	(function() {
		const saved = localStorage.getItem('vnvr-theme');
		const initial = (saved === 'dark' || saved === 'light' || saved === 'system') ? saved : 'system';
		applyTheme(initial);

		if (prefersDarkTheme) {
			prefersDarkTheme.addEventListener('change', () => {
				if (currentThemeSetting === 'system') {
					applyTheme('system');
				}
			});
		}
	})();

	// ─── CHART HELPERS ───────────────────────────────────────────────────────
	// ⚡ Bolt: Extract static maps to avoid reallocation on every render loop
	const LIGHT_TOKENS = {
		bg: '#ffffff',
		border: '#e2e6f0',
		text: '#111827',
		muted: '#6b7280',
		'text-muted': '#4b5563',
		primary: '#3b82f6',
		accent: '#8b5cf6',
	};

	const DARK_TOKENS = {
		bg: '#161b22',
		border: '#21262d',
		text: '#e6edf3',
		muted: '#7d8590',
		'text-muted': '#9ca3af',
		primary: '#58a6ff',
		accent: '#a78bfa',
	};

	function tok(name) {
		const dark = document.documentElement.classList.contains('dark');
		const map = dark ? DARK_TOKENS : LIGHT_TOKENS;
		return map[name] || '#888';
	}

	// ⚡ Bolt: Cache PIE_PALETTE output locally to prevent re-instantiating the array on every invocation
	let cachedPieDark = null;
	let cachedPieLight = null;

	const PIE_PALETTE = () => {
		const dark = document.documentElement.classList.contains('dark');
		if (dark) {
			if (!cachedPieDark) {
				cachedPieDark = [DARK_TOKENS.primary, DARK_TOKENS.accent, '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#84cc16'];
			}
			return cachedPieDark;
		} else {
			if (!cachedPieLight) {
				cachedPieLight = [LIGHT_TOKENS.primary, LIGHT_TOKENS.accent, '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#84cc16'];
			}
			return cachedPieLight;
		}
	};

	// ⚡ Bolt: Cache static bar palette to prevent array reallocation on every render loop
	const STATIC_BAR_PALETTE = [
		'#1d4ed8', // Blue 700
		'#2563eb', // Blue 600
		'#3b82f6', // Blue 500
		'#60a5fa', // Blue 400
		'#93c5fd', // Blue 300
		'#bfdbfe', // Blue 200
		'#dbeafe'  // Blue 100
	];

	function getFlagEmoji(countryCode) {
		if (!countryCode || countryCode === 'Unknown' || countryCode.length !== 2) return '❓';
		try {
			// ⚡ Bolt: Use direct character indexing instead of .split('').map() to prevent array allocations
			const upper = countryCode.toUpperCase();
			return String.fromCodePoint(
				127397 + upper.charCodeAt(0),
				127397 + upper.charCodeAt(1)
			);
		} catch (e) {
			return '❓';
		}
	}

	// ⚡ Bolt: Pre-compile regular expression outside the loop to avoid re-instantiating it
	// and combine multiple replaces into one to optimize string manipulation performance
	const CPU_CLEANUP_REGEX = /\\(R\\)|\\(TM\\)| Processor| CPU| @ \\d+\\.\\d+GHz/gi;

	// ⚡ Bolt: Fast top-N selection to avoid full O(n log n) sort when list.length >> limit.
	// Maintains a small sorted buffer of the best items (O(n * limit) ~ O(n) for small constant limit).
	// Also returns total sum of vk across all items to avoid a second pass for "rest" calculation.
	function selectTopN(list, vk, limit) {
		if (list.length <= limit) {
			const sorted = [...list].sort((a,b) => (b[vk]||0) - (a[vk]||0));
			const totalSum = sorted.reduce((sum, item) => sum + (item[vk]||0), 0);
			return { top: sorted, totalSum };
		}
		const top = [];
		let totalSum = 0;
		for (const item of list) {
			const val = item[vk] || 0;
			totalSum += val;
			if (top.length < limit) {
				top.push(item);
				top.sort((a,b) => (b[vk]||0) - (a[vk]||0));
			} else if (val > (top[top.length-1][vk]||0)) {
				top.pop();
				top.push(item);
				top.sort((a,b) => (b[vk]||0) - (a[vk]||0));
			}
		}
		return { top, totalSum };
	}

	function prepData(list, lk='name', vk='count', limit=8, showFlags=false) {
		if (!list) return { labels: [], data: [] };
		
		// ⚡ Bolt: Use fast top-N selection instead of full sort when list is large relative to limit.
		// This avoids O(n log n) sort overhead for the common case where we only need the first ~10 items.
		// Also returns totalSum to compute "rest" without a second pass over the full list.
		const { top: sortedList, totalSum } = selectTopN(list, vk, limit);
		const labels = [];
		const data = [];
		let topSum = 0;

		for (let i = 0; i < sortedList.length; i++) {
			const item = sortedList[i];
			let name = item[lk];
			if (typeof name === 'string') {
				// Clean up CPU names to fit in mobile charts
				name = name.replace(CPU_CLEANUP_REGEX, '').trim();
				if (name.length > 28) name = name.substring(0, 26) + '...';
			}
			if (showFlags && name !== 'Unknown') {
				name = getFlagEmoji(name) + ' ' + name;
			}
			labels.push(name);
			const val = item[vk];
			data.push(val);
			topSum += val;
		}

		const rest = totalSum - topSum;
		if (rest > 0) {
			labels.push('Other');
			data.push(rest);
		}

		return { labels, data };
	}


	function mkChart(id, type, d, palette, horizontal=false) {
		const ctx = document.getElementById(id)?.getContext('2d');
		if (!ctx) return;
		if (charts[id]) charts[id].destroy();
		const isBar = type === 'bar';
		charts[id] = new Chart(ctx, {
			type,
			data: {
				labels: d.labels,
				datasets: [{
					data: d.data,
					backgroundColor: palette,
					borderWidth: isBar ? 0 : 2,
					borderColor: tok('bg'),
					borderRadius: isBar ? 6 : 0,
				}]
			},
			options: {
				responsive: true, maintainAspectRatio: false,
				indexAxis: horizontal ? 'y' : 'x',
				plugins: {
					legend: {
						display: !isBar,
						position: 'right',
						labels: { color: tok('text'), padding: 14, font: { family: 'Geist', size: 11 }, boxWidth: 10 }
					},
					tooltip: {
						backgroundColor: tok('bg'),
						titleColor: tok('text'), bodyColor: tok('text-muted'),
						borderColor: tok('border'), borderWidth: 1,
						padding: 10, cornerRadius: 8,
					}
				},
				scales: isBar ? {
					x: { grid: { color: tok('border') }, ticks: { color: tok('text-muted'), font: { family: 'Geist, "Twemoji Country Flags", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif', size: 10 } }, beginAtZero: true },
					y: { grid: { display: false }, ticks: { color: tok('text-muted'), font: { family: 'Geist, "Twemoji Country Flags", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", sans-serif', size: 10 } } }
				} : { x: { display:false }, y: { display:false } }
			}
		});
	}

	// ⚡ Bolt: Extract static map to avoid recreation on every render cycle (e.g. theme toggle)
	const NUM_TO_ALPHA2 = {4:'AF',8:'AL',12:'DZ',24:'AO',32:'AR',36:'AU',40:'AT',50:'BD',56:'BE',76:'BR',100:'BG',124:'CA',152:'CL',156:'CN',170:'CO',191:'HR',203:'CZ',208:'DK',818:'EG',246:'FI',250:'FR',276:'DE',300:'GR',344:'HK',356:'IN',360:'ID',364:'IR',376:'IL',380:'IT',392:'JP',410:'KR',458:'MY',484:'MX',528:'NL',554:'NZ',566:'NG',578:'NO',586:'PK',604:'PE',608:'PH',616:'PL',620:'PT',642:'RO',643:'RU',682:'SA',702:'SG',710:'ZA',724:'ES',752:'SE',756:'CH',764:'TH',792:'TR',804:'UA',784:'AE',826:'GB',840:'US',704:'VN',858:'UY',807:'MK'};

	function renderChartsIfReady() {
		if (!lastData) return;
		const pp = PIE_PALETTE();

		const renderMaps = (countries) => {

			// 1. App Installs Map Data
				const countryMap = Object.create(null);
				(lastData.countries||[]).forEach(c => { countryMap[c.name] = c.count; });

				// 2. Site Visitors Map Data
				const siteCountryMap = Object.create(null);
				(lastData.site_countries||[]).forEach(c => { siteCountryMap[c.name] = c.count; });

				// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls to prevent severe performance bottlenecks in hot render loops
				const countriesLen = countries.length;
				const geoData = new Array(countriesLen);
				const siteGeoData = new Array(countriesLen);
				const mapLabels = new Array(countriesLen);

				for (let i = 0; i < countriesLen; i++) {
					const f = countries[i];
					geoData[i] = {
						feature: f,
						value: countryMap[NUM_TO_ALPHA2[+f.id]] || 0
					};
					siteGeoData[i] = {
						feature: f,
						value: siteCountryMap[NUM_TO_ALPHA2[+f.id]] || 0
					};
					mapLabels[i] = f.properties.name;
				}

				const isDark = document.documentElement.classList.contains('dark');

				// Render App Installs Map
				const ctx = document.getElementById('chart-worldmap')?.getContext('2d');
				if (ctx) {
					if (charts['chart-worldmap']) charts['chart-worldmap'].destroy();
					charts['chart-worldmap'] = new Chart(ctx, {
						type: 'choropleth',
						data: { labels: mapLabels, datasets: [{
							label: 'Installs',
							data: geoData,
							backgroundColor(ctx) {
								const v = ctx.raw?.value || 0;
								if (v === 0) return isDark ? '#1c2330' : '#e9ecef';
								const alpha = Math.min(0.2 + v * 0.3, 1);
								return isDark ? 'rgba(88,166,255,' + alpha + ')' : 'rgba(59,130,246,' + alpha + ')';
							},
							borderColor: isDark ? '#21262d' : '#d1d5db',
							borderWidth: 0.5,
						}] },
						options: {
							responsive: true, maintainAspectRatio: false,
							plugins: {
								legend: { display: false },
								tooltip: {
									backgroundColor: tok('bg'), titleColor: tok('text'), bodyColor: tok('text-muted'),
									borderColor: tok('border'), borderWidth: 1, padding: 10, cornerRadius: 8,
									callbacks: { label: function(ctx){ return ctx.raw.feature.properties.name + ': ' + numberFormatter.format(ctx.raw.value||0) + ' install(s)'; } }
								}
							},
							scales: { projection: { axis: 'x', projection: 'naturalEarth1' } }
						}
					});
				}

				// Render Site Visitors Map
				const siteCtx = document.getElementById('chart-site-worldmap')?.getContext('2d');
				if (siteCtx) {
					if (charts['chart-site-worldmap']) charts['chart-site-worldmap'].destroy();
					charts['chart-site-worldmap'] = new Chart(siteCtx, {
						type: 'choropleth',
						data: { labels: mapLabels, datasets: [{
							label: 'Visitors',
							data: siteGeoData,
							backgroundColor(ctx) {
								const v = ctx.raw?.value || 0;
								if (v === 0) return isDark ? '#1c2330' : '#e9ecef';
								const alpha = Math.min(0.2 + v * 0.3, 1);
								return isDark ? 'rgba(167,139,250,' + alpha + ')' : 'rgba(139,92,246,' + alpha + ')'; // Use accent color for site map
							},
							borderColor: isDark ? '#21262d' : '#d1d5db',
							borderWidth: 0.5,
						}] },
						options: {
							responsive: true, maintainAspectRatio: false,
							plugins: {
								legend: { display: false },
								tooltip: {
									backgroundColor: tok('bg'), titleColor: tok('text'), bodyColor: tok('text-muted'),
									borderColor: tok('border'), borderWidth: 1, padding: 10, cornerRadius: 8,
									callbacks: { label: function(ctx){ return ctx.raw.feature.properties.name + ': ' + numberFormatter.format(ctx.raw.value||0) + ' unique(s)'; } }
								}
							},
							scales: { projection: { axis: 'x', projection: 'naturalEarth1' } }
						}
					});
				}
		};

		// World map choropleth & Site map choropleth
		cachedCountriesPromise.then(renderMaps).catch(() => {
			// Fallback: simple bar chart if geo fails to load
			mkChart('chart-worldmap', 'bar', prepData(lastData.countries,'name','count',15,true), STATIC_BAR_PALETTE, false);
			mkChart('chart-site-worldmap', 'bar', prepData(lastData.site_countries,'name','count',15,true), STATIC_BAR_PALETTE, false);
		});

		// Activity Trend Chart
		const activityCtx = document.getElementById('chart-activity')?.getContext('2d');
		if (activityCtx) {
			if (charts['chart-activity']) charts['chart-activity'].destroy();

			// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls
			// to minimize array allocations and garbage collection in hot paths.
			const actLen = lastData.activity.length;
			const activityLabels = new Array(actLen);
			const activityUniques = new Array(actLen);
			const activityPings = new Array(actLen);
			for (let i = 0; i < actLen; i++) {
				const d = lastData.activity[i];
				// ⚡ Bolt: Optimize date parsing. Date.parse is faster than new Date()
				// and dateFormatter.format() natively accepts timestamps.
				activityLabels[i] = dateFormatter.format(Date.parse(d.date));
				activityUniques[i] = d.uniques;
				activityPings[i] = d.pings;
			}

			charts['chart-activity'] = new Chart(activityCtx, {
				type: 'line',
				data: {
					labels: activityLabels,
					datasets: [
						{
							label: 'Unique IDs',
							data: activityUniques,
							borderColor: tok('primary'),
							backgroundColor: 'transparent',
							tension: 0.3,
							pointRadius: 4,
							borderWidth: 3
						},
						{
							label: 'Total Pings',
							data: activityPings,
							borderColor: tok('accent'),
							backgroundColor: 'transparent',
							tension: 0.3,
							pointRadius: 0,
							borderWidth: 2,
							borderDash: [5, 5]
						}
					]
				},
				options: {
					responsive: true, maintainAspectRatio: false,
					plugins: {
						legend: { position: 'top', labels: { color: tok('text') } },
						tooltip: {
							backgroundColor: tok('bg'), titleColor: tok('text'), bodyColor: tok('text-muted'),
							borderColor: tok('border'), borderWidth: 1, padding: 10, cornerRadius: 8
						}
					},
					scales: {
						x: { grid: { display: false }, ticks: { color: tok('text-muted'), maxRotation: 0 } },
						y: { grid: { color: tok('border') }, ticks: { color: tok('text-muted') }, beginAtZero: true }
					}
				}
			});
		}

		// Events Trend Chart
		const eventsCtx = document.getElementById('chart-events')?.getContext('2d');
		if (eventsCtx && lastData.events_trend && lastData.events_trend.length > 0) {
			if (charts['chart-events']) charts['chart-events'].destroy();

			// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls
			// to minimize array allocations and garbage collection in hot paths.
			const evtLen = lastData.events_trend.length;
			const eventsLabels = new Array(evtLen);
			const eventsData = new Array(evtLen);
			for (let i = 0; i < evtLen; i++) {
				const d = lastData.events_trend[i];
				// ⚡ Bolt: Optimize date parsing. Date.parse is faster than new Date()
				// and dateFormatter.format() natively accepts timestamps.
				eventsLabels[i] = dateFormatter.format(Date.parse(d.date));
				eventsData[i] = d.events;
			}

			charts['chart-events'] = new Chart(eventsCtx, {
				type: 'line',
				data: {
					labels: eventsLabels,
					datasets: [
						{
							label: 'Total Events',
							data: eventsData,
							borderColor: tok('accent'),
							backgroundColor: 'rgba(139, 92, 246, 0.1)',
							tension: 0.3,
							pointRadius: 4,
							borderWidth: 3,
							fill: true
						}
					]
				},
				options: {
					responsive: true, maintainAspectRatio: false,
					plugins: {
						legend: { position: 'top', labels: { color: tok('text') } },
						tooltip: {
							backgroundColor: tok('bg'), titleColor: tok('text'), bodyColor: tok('text-muted'),
							borderColor: tok('border'), borderWidth: 1, padding: 10, cornerRadius: 8
						}
					},
					scales: {
						x: { grid: { display: false }, ticks: { color: tok('text-muted'), maxRotation: 0 } },
						y: { grid: { color: tok('border') }, ticks: { color: tok('text-muted') }, beginAtZero: true }
					}
				}
			});
		} else if (eventsCtx) {
			if (charts['chart-events']) charts['chart-events'].destroy();
			mkChart('chart-events', 'bar', {labels: ['No Data'], data: [0]}, STATIC_BAR_PALETTE);
		}
		
		// Site Activity Trend Chart
		const siteActivityCtx = document.getElementById('chart-site-activity')?.getContext('2d');
		if (siteActivityCtx && lastData.site_activity && lastData.site_activity.length > 0) {
			if (charts['chart-site-activity']) charts['chart-site-activity'].destroy();

			// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls
			// to minimize array allocations and garbage collection in hot paths.
			const siteActLen = lastData.site_activity.length;
			const siteActivityLabels = new Array(siteActLen);
			const siteActivityUniques = new Array(siteActLen);
			const siteActivityPageviews = new Array(siteActLen);
			for (let i = 0; i < siteActLen; i++) {
				const d = lastData.site_activity[i];
				// ⚡ Bolt: Optimize date parsing. Date.parse is faster than new Date()
				// and dateFormatter.format() natively accepts timestamps.
				siteActivityLabels[i] = dateFormatter.format(Date.parse(d.date));
				siteActivityUniques[i] = d.uniques;
				siteActivityPageviews[i] = d.pageviews;
			}

			charts['chart-site-activity'] = new Chart(siteActivityCtx, {
				type: 'line',
				data: {
					labels: siteActivityLabels,
					datasets: [
						{
							label: 'Unique Visitors',
							data: siteActivityUniques,
							borderColor: tok('accent'),
							backgroundColor: 'transparent',
							tension: 0.3,
							pointRadius: 4,
							borderWidth: 3
						},
						{
							label: 'Total Pageviews',
							data: siteActivityPageviews,
							borderColor: tok('primary'),
							backgroundColor: 'transparent',
							tension: 0.3,
							pointRadius: 0,
							borderWidth: 2,
							borderDash: [5, 5]
						}
					]
				},
				options: {
					responsive: true, maintainAspectRatio: false,
					plugins: {
						legend: { position: 'top', labels: { color: tok('text') } },
						tooltip: {
							backgroundColor: tok('bg'), titleColor: tok('text'), bodyColor: tok('text-muted'),
							borderColor: tok('border'), borderWidth: 1, padding: 10, cornerRadius: 8
						}
					},
					scales: {
						x: { grid: { display: false }, ticks: { color: tok('text-muted'), maxRotation: 0 } },
						y: { grid: { color: tok('border') }, ticks: { color: tok('text-muted') }, beginAtZero: true }
					}
				}
			});
		} else if (siteActivityCtx) {
		    // Empty state for site activity
			if (charts['chart-site-activity']) charts['chart-site-activity'].destroy();
			mkChart('chart-site-activity', 'bar', {labels: ['No Data'], data: [0]}, STATIC_BAR_PALETTE);
		}

		const distRaw = lastData.cameras_dist || [];
		// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls to prevent severe performance bottlenecks in hot render loops
		const distLen = distRaw.length;
		const distLabels = new Array(distLen);
		const distData = new Array(distLen);
		for (let i = 0; i < distLen; i++) {
			distLabels[i] = distRaw[i].name + ' cam';
			distData[i] = distRaw[i].count;
		}
		mkChart('chart-cameras-dist', 'bar', { labels: distLabels, data: distData }, STATIC_BAR_PALETTE);

		const gdistRaw = lastData.groups_dist || [];
		// ⚡ Bolt: Use a single-pass loop with pre-allocated arrays instead of multiple .map() calls to prevent severe performance bottlenecks in hot render loops
		const gdistLen = gdistRaw.length;
		const gdistLabels = new Array(gdistLen);
		const gdistData = new Array(gdistLen);
		for (let i = 0; i < gdistLen; i++) {
			gdistLabels[i] = gdistRaw[i].name + ' grp';
			gdistData[i] = gdistRaw[i].count;
		}
		mkChart('chart-groups-dist', 'bar', { labels: gdistLabels, data: gdistData }, STATIC_BAR_PALETTE);
		mkChart('chart-versions',     'bar',      prepData(lastData.versions), STATIC_BAR_PALETTE);
		mkChart('chart-versions-pie', 'doughnut', prepData(lastData.versions_24h), PIE_PALETTE());
		mkChart('chart-ram',          'bar',      prepData(lastData.ram,'name','count',8), STATIC_BAR_PALETTE);
		mkChart('chart-cpu-models',   'bar',      prepData(lastData.cpu_models,'name','count',12), STATIC_BAR_PALETTE, true);
		mkChart('chart-cpu-cores',    'bar',      prepData(lastData.cpu_cores,'name','count',10), STATIC_BAR_PALETTE, true);
		
		mkChart('chart-arch',         'doughnut', prepData(lastData.arch), PIE_PALETTE());
		mkChart('chart-arch-24h',     'doughnut', prepData(lastData.arch_24h), PIE_PALETTE());
		
		mkChart('chart-motion-engines', 'doughnut', prepData(lastData.motion_engines), PIE_PALETTE());
		
		// New Charts logic
		mkChart('chart-recent-countries', 'bar', prepData(lastData.countries_24h, 'name', 'count', 12, true), STATIC_BAR_PALETTE, window.innerWidth < 600);
		const leaderboardData = prepData(lastData.countries, 'name', 'count', 10, true);
		const maxLbValue = Math.max(...leaderboardData.data, 1);
		const lbEl = document.getElementById('leaderboard-countries');
		if(lbEl) {
			lbEl.textContent = ''; // clear existing rows safely

			// ⚡ Bolt: Use a DocumentFragment to batch DOM insertions and minimize layout reflows when dynamically building large lists
			const fragment = document.createDocumentFragment();

			leaderboardData.labels.forEach((name, i) => {
				const val = leaderboardData.data[i];
				const pct = (val / maxLbValue) * 100;
				// Extract emoji (first 2 chars if surrogate pair) and the rest
				let emoji = '';
				let textName = name;
				if (name !== 'Other' && name.length > 2) {
					// ⚡ Bolt: Use .indexOf() and .substring() instead of .split() and .join() to prevent array allocation overhead in hot render loops
					const spaceIdx = name.indexOf(' ');
					if (spaceIdx !== -1) {
						emoji = name.substring(0, spaceIdx);
						textName = name.substring(spaceIdx + 1);
					}
				}

				const tr = document.createElement('tr');
				tr.style.borderBottom = '1px solid var(--border)';
				tr.style.background = \`linear-gradient(to right, var(--primary-light) \${pct}%, transparent \${pct}%)\`;

				const tdLeft = document.createElement('td');
				tdLeft.style.padding = '0.6rem 0.5rem';
				tdLeft.style.borderRadius = '4px 0 0 4px';

				const spanEmoji = document.createElement('span');
				spanEmoji.style.fontFamily = "'Twemoji Country Flags', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'";
				spanEmoji.textContent = emoji;
				spanEmoji.setAttribute("aria-hidden", "true");

				const spanText = document.createElement('span');
				spanText.style.marginLeft = '4px';
				spanText.textContent = textName;

				tdLeft.appendChild(spanEmoji);
				tdLeft.appendChild(spanText);

				const tdRight = document.createElement('td');
				tdRight.style.textAlign = 'right';
				tdRight.style.padding = '0.6rem 0.5rem';
				tdRight.style.fontWeight = '600';
				tdRight.style.color = 'var(--primary)';
				tdRight.style.borderRadius = '0 4px 4px 0';
				tdRight.textContent = numberFormatter.format(val);

				tr.appendChild(tdLeft);
				tr.appendChild(tdRight);

				fragment.appendChild(tr);
			});

			lbEl.appendChild(fragment);
		}
	}

	function renderDashboard(data) {
		lastData = data;
		const set = (id, v) => {
			const el = document.getElementById(id);
			if (el) {
				const num = (v !== undefined && v !== null) ? Number(v) : 0;
				if (num > 0) {
					animateValue(el, 0, num, 1200);
				} else {
					el.textContent = '0';
				}
			}
		};
		set('kpi-active',        data.active_installs);
		

		set('kpi-total',         data.total_installs);
		let activeCountriesCount = 0;
		if (data.countries) {
			for (let i = 0; i < data.countries.length; i++) {
				if (data.countries[i].name !== 'Unknown') activeCountriesCount++;
			}
		}
		set('kpi-countries',     activeCountriesCount);
		
		set('kpi-cameras',       data.total_cameras);
		set('kpi-events',        data.total_events || 0);
		set('kpi-groups',        data.total_groups);
		set('kpi-gpu',           data.gpu_enabled);
		set('kpi-notifications', data.notifications_enabled);
		set('kpi-ai',            data.total_motion_ai || data.total_motion_ai_engine);
		set('kpi-mqtt',          data.total_mqtt_active);
		set('kpi-onvif',         data.total_onvif_cameras);
		set('kpi-substreams',    data.total_substream_cameras);
		set('kpi-site-visitors-30d', data.site_total_visitors_30d);
		set('kpi-site-visitors-alltime', data.site_total_visitors_all_time);
		set('kpi-site-pageviews-30d', data.site_total_pageviews_30d);
		set('kpi-site-pageviews-alltime', data.site_total_pageviews_all_time);

		renderChartsIfReady();

		document.getElementById('loader').style.display = 'none';
		document.getElementById('dashboard').style.display = 'block';

		// Init Animate On Scroll (AOS)
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('in-view');
					observer.unobserve(entry.target);
				}
			});
		}, { rootMargin: '0px 0px -40px 0px', threshold: 0 });

		document.querySelectorAll('.page-title, .kpi-card, .card').forEach((el, i) => {
			el.classList.add('aos');
			// stagger solo leggermente per evitare blocchi simultanei
			el.style.transitionDelay = ((i % 4) * 0.05) + 's';
			observer.observe(el);
		});
	}

	async function fetchStats() {
		document.getElementById('loader').style.display = 'flex';
		document.getElementById('dashboard').style.display = 'none';
		document.getElementById('error-msg').style.display = 'none';
		try {
			const statsPromise = window.__apiStatsPromise || fetch('${prefix}/api/stats', {
				signal: (window.AbortSignal && AbortSignal.timeout) ? AbortSignal.timeout(10000) : undefined
			});
			window.__apiStatsPromise = null;
			const res = await statsPromise;
			if (!res.ok) throw new Error('HTTP ' + res.status);
			const data = await res.json();
			if (data.error) throw new Error(data.error);
			renderDashboard(data);
		} catch(e) {
			console.error(e);
			document.getElementById('loader').style.display = 'none';
			document.getElementById('error-msg').style.display = 'flex';
		}
	}

	document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
	document.getElementById('retry-btn')?.addEventListener('click', fetchStats);

	// Keyboard shortcuts
	document.addEventListener('keydown', (e) => {
		if (!e.ctrlKey && !e.altKey && !e.metaKey) {
			const key = e.key.toLowerCase();
			const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';

			if (activeTag !== 'input' && activeTag !== 'textarea' && activeTag !== 'select') {
				if (key === 't') {
					toggleTheme();
				} else if (key === 'r') {
					const errorMsg = document.getElementById('error-msg');
					if (errorMsg && errorMsg.style.display === 'flex') {
						fetchStats();
					}
				}
			}
		}
	});

	fetchStats();
</script>
</body>
</html>`;
  return htmlTemplate;
};

