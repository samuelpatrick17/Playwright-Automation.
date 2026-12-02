// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';
import { permission } from 'node:process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests',
  // retries:1,
    //  workers:3,

  timeout: 30 * 1000,
  expect:{
    timeout : 5000,
  },
  reporter: 'html',
 
  projects :[

    {
      name : 'safari',
      use: {
    browserName: 'webkit',
    headless: false,
    screenshot: 'on', 
    trace: 'off',
    ...devices['iPhone 17e']     //mobile testing
  
      },
    },

     {
      name : 'chrome',
       use: {
    browserName: 'chromium',
    headless: false,
    video: 'retain-on-failure',
    screenshot: 'on',  
    trace: 'on',//off, on
    ignoreHTTPSErrors: true,
    permissions: ['geolocation'],
    // ...devices['Galaxy S9+'],
    // viewport :{width:720,height:720}
},
    }

  ]
  


  
   

});

module.exports = config