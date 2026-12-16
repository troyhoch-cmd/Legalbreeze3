import { defineConfig, mergeConfig } from 'vite';
import appConfig from './vite.config';

export default mergeConfig(appConfig, defineConfig({
  root: 'design',
  envDir: '..',
  cacheDir: '../node_modules/.vite-design',
  publicDir: '../public',
}));
