
import { test as base } from '@playwright/test';

import ApiClient from '../clients/api-client.js';
import AuthService from '../services/auth.service.js';
import UsersService from '../services/users.service.js';

// Below documentations is jSDOC annotations to provide type information for the ApiClient class and the test fixture. This helps with code completion and type checking in editors that support JSDOC.
/**
 * @typedef {import('../clients/api-client.js').default} ApiClient
 */

/**
 * @typedef {import('../services/auth.service.js').default} AuthService
 */

/**
 * @typedef {import('../services/users.service.js').default} UsersService
 */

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
});

export { expect } from '@playwright/test';
