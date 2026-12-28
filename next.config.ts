import type { NextConfig } from 'next';

// Every page is made ready at build time, so the site is plain fast files.
const config: NextConfig = { output: 'export', trailingSlash: true };
export default config;
