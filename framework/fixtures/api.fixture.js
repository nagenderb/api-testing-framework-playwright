
import { test as base } from '@playwright/test';

import ApiClient from '../clients/api-client.js';
import AuthService from '../services/auth.service.js';
import UsersService from '../services/user.service.js';
import AuthManager from '../utils/auth-manager.js';
import environmentConfig from '../../config/environment.js';
// Below documentations is jSDOC annotations to provide type information for the ApiClient class and the test fixture. This helps with code completion and type checking in editors that support JSDOC.
/**
 * @typedef {import('../clients/api-client.js').default} ApiClient
 */

/**
 * @typedef {import('../services/auth.service.js').default} AuthService
 */

/**
 * @typedef {import('../services/user.service.js').default} UsersService
 */

/**
 * @typedef {import('../utils/auth-manager.js').default} AuthManager
 */


/** @type {import('@playwright/test').TestType<
  {
    apiClient: ApiClient,
    authService: AuthService,
    usersService: UsersService,
    authManager: AuthManager
    
  },
  {
    workerApiClient: ApiClient,
    workerAuthService: AuthService,
    workerAuthManager: AuthManager
  }
>} */

// /** @type {import('@playwright/test').TestType<{apiClient: ApiClient}, {}>} */
// /** @type {import('@playwright/test').TestType<{apiClient: ApiClient, authService: AuthService}, {}>} */
/** @type {import('@playwright/test').TestType<{apiClient: ApiClient, authService: AuthService, usersService: UsersService}, {}>} */
export const test = base.extend({
  apiClient: async ({ request }, use) => {
    const apiClient = new ApiClient(request);
    await use(apiClient);
  },

  authService: async ({ apiClient }, use) => {
    const authService = new AuthService(apiClient);
    await use(authService);
 },
 usersService: async ({ apiClient }, use) => {
  const usersService = new UsersService(apiClient);
  await use(usersService);
},
 authManager: async ({ authService }, use) => {
  const authManager = new AuthManager(authService);
    await use(authManager);
    },
  workerApiClient: [
    async ({ playwright }, use) => {
      const request = await playwright.request.newContext({
        baseURL: environmentConfig.baseURL,
        extraHTTPHeaders: {
          Accept: 'application/json',
        },
      });

      const apiClient = new ApiClient(request);

      await use(apiClient);

      await request.dispose();
    },
    { scope: 'worker' },
  ],
  workerAuthService: [
  async ({ workerApiClient }, use) => {
    const authService = new AuthService(workerApiClient);

    await use(authService);
  },
  { scope: 'worker' },
],
workerAuthManager: [
  async ({ workerAuthService }, use) => {
    const authManager = new AuthManager(workerAuthService);

    await use(authManager);
  },
  { scope: 'worker' },
],
});

export { expect } from '@playwright/test';
