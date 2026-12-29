import type { NextConfig } from 'next';

// GitHub Pages only serves static files, so the whole site is exported to ./out
const config: NextConfig = { output: 'export' };

export default config;
