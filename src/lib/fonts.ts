import localFont from 'next/font/local';

const inter = localFont({src: '../fonts/inter-latin-wght-normal.woff2', weight: '100 900', variable: '--font-inter', display: 'swap'});
const spartan = localFont({src: '../fonts/league-spartan-latin-wght-normal.woff2', weight: '100 900', variable: '--font-spartan', display: 'swap', preload: false});

export const fontVariables = `${inter.variable} ${spartan.variable}`;
