// Where to find each course, and its icon.

const courseSlug = name => name.toLowerCase().replaceAll(' ', '-');
const courseUrl = name => `course.html?${courseSlug(name)}`;

// Drawn on a 32 by 32 grid. Shapes with the class "line" have no fill.
const courseIcons = {
  'Algebra': '<path class="line" d="m4 10 9 12M13 10 4 22M19 13h9M19 19h9"/>',
  'Algorithms': '<rect x="9" y="3" width="10" height="6" rx="1.5"/><path d="m14 13 6 4-6 4-6-4z"/><rect x="9" y="24" width="10" height="5" rx="1.5"/><path class="line" d="M14 9v4M14 21v3M20 17h6V6h-7"/>',
  'Analytic geometry': '<path class="line" d="M5 4v23h23"/><ellipse cx="17" cy="15" rx="9" ry="5" transform="rotate(-30 17 15)"/>',
  'Analytical mechanics': '<path class="line" d="M8 4h16M16 4l-5 11 9 8"/><circle cx="11" cy="15" r="3"/><circle cx="21" cy="24" r="4"/>',
  'Applications of integration': '<path d="M8 27V16c4-9 9-9 16-2v13z"/><path class="line" d="M4 27h24M13.3 27V9.5M18.7 27V9.7"/>',
  'Arithmetic': '<path class="line" d="M5 9h8M9 5v8M19 9h8M6 20l6 6M12 20l-6 6M19 21h8M19 25h8"/>',
  'Audio processing': '<path class="line" d="M4 14v4M8 10v12M12 5v22M16 11v10M20 7v18M24 12v8M28 14v4"/>',
  'Block coding': '<path d="M5 10h6a3.2 3.2 0 1 1 6 0h6v6a3.2 3.2 0 1 1 0 6v6H5z"/>',
  'Blockchain': '<rect x="2" y="12" width="7" height="8" rx="1.5"/><rect x="12.5" y="12" width="7" height="8" rx="1.5"/><rect x="23" y="12" width="7" height="8" rx="1.5"/><path class="line" d="M9 16h3.5M19.5 16H23"/>',
  'Classical mechanics': '<path d="M4 27V12l24 15z"/><circle cx="15.3" cy="14.2" r="4"/>',
  'Compilers': '<path class="line" d="m9 9-6 7 6 7M12 16h7m-3-3 3 3-3 3"/><rect x="22" y="9" width="8" height="14" rx="1.5"/><path class="line" d="M25 13h2M25 16h2M25 19h2"/>',
  'Computer animation': '<rect x="4" y="13" width="24" height="15" rx="2"/><path d="M4 13 3 8.5 26 3l1 4.5z"/><path class="line" d="m10 6.8 3 3.9M17.5 5l3 4"/>',
  'Computer architecture': '<path d="M4 8h9l3 4 3-4h9l-5 14H9z"/><path class="line" d="M8.5 3v5M23.5 3v5M16 22v7"/>',
  'Computer graphics': '<path d="m16 3 11 6v14l-11 6-11-6V9z"/><path class="line" d="m5 9 11 6 11-6M16 15v14"/>',
  'Computer networks': '<circle cx="16" cy="16" r="12.5"/><ellipse class="line" cx="16" cy="16" rx="5.5" ry="12.5"/><path class="line" d="M3.5 16h25"/>',
  'Computer vision': '<path d="M3 16c7-11 19-11 26 0-7 11-19 11-26 0z"/><circle cx="16" cy="16" r="4.5"/>',
  'Continuous probability': '<path d="M3 25c8 0 7-18 13-18s5 18 13 18z"/><path class="line" d="M16 7v18"/>',
  'Cryptography': '<circle cx="10" cy="21" r="6.5"/><path class="line" d="M14.7 16.3 27 4M22 9l4 4M18 13l3 3"/>',
  'Cybersecurity': '<path d="m16 3 11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z"/><path class="line" d="m11 15.5 3.5 3.5 6.5-7"/>',
  'Data literacy': '<rect x="5" y="17" width="5" height="10" rx="1"/><rect x="13.5" y="11" width="5" height="16" rx="1"/><rect x="22" y="5" width="5" height="22" rx="1"/><path class="line" d="M3 27h26"/>',
  'Data structures': '<path d="m16 4 12 6-12 6-12-6z"/><path class="line" d="m4 16 12 6 12-6M4 22l12 6 12-6"/>',
  'Database systems': '<path d="M5 7v18a11 4 0 0 0 22 0V7"/><ellipse cx="16" cy="7" rx="11" ry="4"/><path class="line" d="M5 16a11 4 0 0 0 22 0"/>',
  'Deep learning': '<path class="line" d="M6 10 16 6 26 16 16 26 6 22 16 16h10M6 10l10 6M6 10l10 16M6 22 16 6"/><circle cx="6" cy="10" r="2.5"/><circle cx="6" cy="22" r="2.5"/><circle cx="16" cy="6" r="2.5"/><circle cx="16" cy="16" r="2.5"/><circle cx="16" cy="26" r="2.5"/><circle cx="26" cy="16" r="2.5"/>',
  'Differential calculus': '<path class="line" d="M5 27C6 12 14 8 28 8M3.5 20.8 17.5 4.4"/><circle cx="9.4" cy="13.8" r="2.3"/>',
  'Differential equations': '<path class="line" d="m4 10 4-4M14 9l4-2M24 8h4M4.5 19l3-6M14 18l4-4M23.5 17l5-2M6 28.5v-5M14.5 28l3-5M24 27l4-4"/>',
  'Digital logic': '<path d="M9 6h6a10 10 0 0 1 0 20H9z"/><path class="line" d="M3 11h6M3 21h6M25 16h5"/>',
  'Discrete mathematics': '<circle cx="11.5" cy="16" r="8.5"/><circle cx="20.5" cy="16" r="8.5"/>',
  'Distributed systems': '<circle cx="16" cy="7" r="4"/><circle cx="6" cy="25" r="4"/><circle cx="26" cy="25" r="4"/><path class="line" d="M14.1 10.5 7.9 21.5M17.9 10.5l6.2 11M10 25h12"/>',
  'Dynamical systems': '<path class="line" d="M16 16c0-2 3-2 3 1 0 4-7 4-7-1 0-7 12-7 12 1 0 9-17 9-17-1C7 5 23 2 28 11"/>',
  'Electromagnetism': '<path d="M6 5h6v11a4 4 0 0 0 8 0V5h6v11a10 10 0 0 1-20 0z"/><path class="line" d="M6 10h6M20 10h6"/>',
  'Exponential functions': '<path class="line" d="M5 4v23h23M8 23c10 0 16-5 18-18"/>',
  'Fluid simulation': '<path d="M16 3c5 6 7 9 7 12.5a7 7 0 0 1-14 0C9 12 11 9 16 3z"/><path class="line" d="M4 27c3-2.5 5-2.5 8 0s5 2.5 8 0 5-2.5 8 0"/>',
  'Fourier analysis': '<path class="line" d="M3 10c3-7 5-7 8 0s5 7 8 0 5-7 9 0M3 23c2-6 2.2-6 4.2 0s2 6 4.2 0 2-6 4.2 0 2 6 4.2 0 2-6 4.2 0 2 6 4.2 0"/>',
  'Functions': '<rect x="9" y="7" width="14" height="18" rx="3"/><path class="line" d="M2 16h7M23 16h7m-3-3 3 3-3 3M19 11.5c-2.5-1.2-3.5 0-3.5 2.5v7M13 16h5"/>',
  'Generative AI': '<path d="M13 7c1.5 7 3 8.5 10 10-7 1.5-8.5 3-10 10-1.5-7-3-8.5-10-10 7-1.5 8.5-3 10-10z"/><path d="M25 3c.6 2.6 1.4 3.4 4 4-2.6.6-3.4 1.4-4 4-.6-2.6-1.4-3.4-4-4 2.6-.6 3.4-1.4 4-4z"/>',
  'Geometry': '<circle cx="16" cy="5.5" r="2.5"/><path class="line" d="M15 8 8 28M17 8l7 20M10.8 20c3 2.5 7.4 2.5 10.4 0"/>',
  'Graph algorithms': '<path class="line" d="M6 16 16 6l10 10-10 10zM16 6v20"/><circle cx="6" cy="16" r="3"/><circle cx="16" cy="6" r="3"/><circle cx="16" cy="26" r="3"/><circle cx="26" cy="16" r="3"/>',
  'Human-computer interaction': '<path d="m8 4 17 10-7 2.5 5 8-4 2.5-5-8-6 5z"/>',
  'Image processing': '<rect x="4" y="5" width="24" height="22" rx="3"/><circle cx="11" cy="12" r="2.5"/><path class="line" d="m4 24 7-6 5 4 6-7 6 6"/>',
  'Infinite series': '<path class="line" d="M24 9V5H8l9 11-9 11h16v-4"/>',
  'Information theory': '<rect x="5" y="7" width="9" height="18" rx="4.5"/><path class="line" d="m19 11 5-4v18M19 25h9"/>',
  'Integral calculus': '<path class="line" d="M22 7c0-5-6-5-6 2v14c0 7-6 7-6 2"/>',
  'Linear algebra': '<path class="line" d="M9 4H5v24h4M23 4h4v24h-4"/><circle cx="12" cy="11" r="1.8"/><circle cx="20" cy="11" r="1.8"/><circle cx="12" cy="21" r="1.8"/><circle cx="20" cy="21" r="1.8"/>',
  'Machine learning': '<path class="line" d="M5 28 28 5"/><circle cx="7" cy="8" r="2.5"/><circle cx="15" cy="6" r="2.5"/><circle cx="7" cy="17" r="2.5"/><rect x="22" y="15" width="5" height="5" rx="1"/><rect x="15" y="22" width="5" height="5" rx="1"/><rect x="24" y="24" width="5" height="5" rx="1"/>',
  'Multivariable calculus': '<g transform="rotate(-20 16 16)"><ellipse cx="16" cy="16" rx="13" ry="10"/><ellipse cx="17" cy="16" rx="8.5" ry="6"/><ellipse cx="18" cy="16" rx="3.5" ry="2.2"/></g>',
  'Natural language processing': '<path d="M5 5h22a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H14l-7 6v-6H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path class="line" d="M9 11h14M9 16h9"/>',
  'Number theory': '<path class="line" d="M13 4 10 28M23 4l-3 24M5 11.5h23M4 20.5h23"/>',
  'Numerical methods': '<rect x="7" y="3" width="18" height="26" rx="3"/><rect x="11" y="7" width="10" height="5" rx="1"/><path class="line" stroke-width="2.5" d="M11.5 18h.01M16 18h.01M20.5 18h.01M11.5 23.5h.01M16 23.5h.01M20.5 23.5h.01"/>',
  'Operating systems': '<rect x="7" y="7" width="18" height="18" rx="4"/><rect x="12.5" y="12.5" width="7" height="7" rx="1.5"/><path class="line" d="M12 3v4M20 3v4M12 25v4M20 25v4M3 12h4M3 20h4M25 12h4M25 20h4"/>',
  'Optics': '<path d="M16 4c5 7 5 17 0 24-5-7-5-17 0-24z"/><path class="line" d="M2 10h11M2 22h11M19.3 10 30 16l-10.7 6"/>',
  'Optimization': '<path class="line" d="M3 5c2 16 7 23 13 23S27 21 29 5"/><circle cx="16" cy="23" r="4"/>',
  'Parallel computing': '<path class="line" d="M4 7h23m-3.5-3.5L27 7l-3.5 3.5M4 16h23m-3.5-3.5L27 16l-3.5 3.5M4 25h23m-3.5-3.5L27 25l-3.5 3.5"/>',
  'Partial differential equations': '<path class="line" d="M11 8c3-5 12-6 12 6 0 9-4 13-8 13-7 0-8-12 0-13 4 0 7 2 8 5"/>',
  'Physics-based simulation': '<path class="line" d="M6 3h20M16 3v3l-5 2 10 3-10 3 10 3-5 2v2"/><rect x="9" y="21" width="14" height="8" rx="1.5"/>',
  'Polynomials': '<path class="line" d="m5 12 11 15M16 12 5 27M21 8c0-5 7-5 7 0 0 3-7 4-7 7h7"/>',
  'Probability': '<rect x="5" y="5" width="22" height="22" rx="5"/><path class="line" stroke-width="3.5" d="M11 11h.01M21 11h.01M16 16h.01M11 21h.01M21 21h.01"/>',
  'Programming': '<rect x="3" y="5" width="26" height="22" rx="3"/><path class="line" d="m9 12 5 4-5 4M17 21h6"/>',
  'Programming languages': '<path class="line" d="M12 4c-4 0-5 2-5 5v3c0 2-1 4-3 4 2 0 3 2 3 4v3c0 3 1 5 5 5M20 4c4 0 5 2 5 5v3c0 2 1 4 3 4-2 0-3 2-3 4v3c0 3-1 5-5 5"/><circle cx="16" cy="16" r="2"/>',
  'Quantum computing': '<ellipse cx="16" cy="16" rx="13" ry="5"/><ellipse class="line" cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)"/><ellipse class="line" cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="1.5"/>',
  'Rational numbers': '<path d="M14 18V6a12 12 0 1 0 12 12z"/><path d="M19 13V3a10 10 0 0 1 10 10z"/>',
  'Reinforcement learning': '<path class="line" d="M26 12A11 11 0 0 0 6 11M6 5v6h6M6 20a11 11 0 0 0 20 1M26 27v-6h-6"/><circle cx="16" cy="16" r="3.5"/>',
  'Rendering': '<circle cx="19" cy="19" r="9.5"/><path class="line" d="M13.5 19a5.5 5.5 0 0 1 5.5-5.5M3 8h3M8 3v3M4 4l2 2M4 13l2.5-2M13 4l-2 2.5"/>',
  'Shapes': '<path d="m16 3 6.5 10h-13z"/><circle cx="9" cy="23" r="5.5"/><rect x="18" y="18" width="10" height="10" rx="1"/>',
  'Signal processing': '<path class="line" d="M3 16h26M6 16v-5M11 16V6M16 16v-4M21 16v6M26 16v9"/><circle cx="6" cy="10" r="2"/><circle cx="11" cy="5" r="2"/><circle cx="16" cy="11" r="2"/><circle cx="21" cy="22" r="2"/><circle cx="26" cy="26" r="2"/>',
  'Software engineering': '<path class="line" d="M9 9v14M23 13c0 7-14 4-14 10"/><circle cx="9" cy="6" r="3"/><circle cx="9" cy="26" r="3"/><circle cx="23" cy="10" r="3"/>',
  'Software security': '<ellipse cx="16" cy="19" rx="6.5" ry="8.5"/><path class="line" d="M12 12a4 4 0 0 1 8 0M16 11v16.5M9.5 16 4 13M9 20H3M10 24l-5 4M22.5 16l5.5-3M23 20h6M22 24l5 4M13 8l-2-4M19 8l2-4"/>',
  'Speech processing': '<rect x="11" y="3" width="10" height="16" rx="5"/><path class="line" d="M6 14a10 10 0 0 0 20 0M16 24v5M11 29h10"/>',
  'SQL': '<rect x="4" y="5" width="24" height="22" rx="2.5"/><path class="line" d="M4 12h24M4 19.5h24M13 12v15"/>',
  'Statistical modeling': '<path class="line" d="M5 4v23h23M9 22 27 8"/><circle cx="11" cy="14" r="1.8"/><circle cx="16" cy="21" r="1.8"/><circle cx="19" cy="9" r="1.8"/><circle cx="24" cy="16" r="1.8"/>',
  'Statistics': '<rect x="9" y="9" width="14" height="14" rx="1.5"/><path class="line" d="M3 16h6M23 16h6M3 12v8M29 12v8M14 9v14"/>',
  'Systems programming': '<rect x="15" y="4" width="13" height="24" rx="2"/><path class="line" d="M15 12h13M15 20h13M3 16h9m-3-3 3 3-3 3"/>',
  'Theory of computation': '<circle cx="6.5" cy="16" r="4"/><circle cx="22" cy="16" r="7.5"/><circle cx="22" cy="16" r="4"/><path class="line" d="M10.5 16h4M4 12.5C2 5 11 5 9 12.5"/>',
  'Trigonometry': '<circle class="line" cx="16" cy="16" r="12.5"/><path d="M16 16 24.8 7.2V16z"/><path class="line" d="M3.5 16h25"/>',
  'Vector calculus': '<path class="line" d="M8 6h12m-3-3 3 3-3 3M26 8v12m3-3-3 3-3-3M24 26H12m3 3-3-3 3-3M6 24V12m-3 3 3-3 3 3"/>',
  'Waves': '<path class="line" d="M3 9c3-5 5.5-5 8.5 0s5.5 5 8.5 0 5.5-5 8.5 0M3 16c3-5 5.5-5 8.5 0s5.5 5 8.5 0 5.5-5 8.5 0M3 23c3-5 5.5-5 8.5 0s5.5 5 8.5 0 5.5-5 8.5 0"/>',
  'Web development': '<rect x="3" y="5" width="26" height="22" rx="3"/><path class="line" d="M3 11h26M7 8h.01M10.5 8h.01M13 16l-3 3 3 3M19 16l3 3-3 3"/>',
  'Web services': '<rect x="4" y="5" width="24" height="9.5" rx="2"/><rect x="4" y="18" width="24" height="9.5" rx="2"/><path class="line" d="M9 9.7h.01M13 9.7h.01M19 9.7h4M9 22.7h.01M13 22.7h.01M19 22.7h4"/>',
};

function courseIcon(name) {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('class', 'icon');
  icon.setAttribute('viewBox', '0 0 32 32');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = courseIcons[name];
  return icon;
}

function element(tag, className, ...content) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  result.append(...content);
  return result;
}

const sentence = text => text[0].toUpperCase() + text.slice(1);
