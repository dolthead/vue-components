import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

export default mergeConfig(viteConfig, defineConfig({
    test: {
        server: {
            deps: {
                inline: ['@ionic/core', '@ionic/vue', 'ionicons'],
            },
        },
        globals: true,
        environment: 'jsdom',
    },
}));
