import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./e2e',workers:1,timeout:45_000,use:{baseURL:'http://127.0.0.1:4208',channel:process.env.PLAYWRIGHT_CHANNEL||undefined,trace:'retain-on-failure'},webServer:{command:'npm run dev -- --port 4208 --strictPort',url:'http://127.0.0.1:4208',reuseExistingServer:false}});
