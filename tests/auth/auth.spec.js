import { test, expect } from '../../framework/fixtures/api.fixture.js';

test('POST - Login with valid credentials', async ({ authService }) => {
  const response = await authService.login({
    username: 'emilys',
    password: 'emilyspass',
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.accessToken).toBeDefined();
  expect(responseBody.refreshToken).toBeDefined();
  expect(responseBody.username).toBe('emilys');
});

test('POST - Login with invalid credentials', async ({ authService }) => {
  const response = await authService.login({
    username: 'invaliduser',
    password: 'wrongpassword',
  });

  expect(response.status()).toBe(400);

  const responseBody = await response.json();

  expect(responseBody).toHaveProperty('message');
});

// test('GET - Fetch current authenticated user', async ({ authService }) => {
//   // Step 1: Login
//   const loginResponse = await authService.login({
//     username: 'emilys',
//     password: 'emilyspass',
//   });

//   expect(loginResponse.status()).toBe(200);

//   // Step 2: Extract access token
//   const loginBody = await loginResponse.json();
//   console.log(loginBody);
//   const accessToken = loginBody.accessToken;

//   // Step 3: Fetch authenticated user
//   const userResponse = await authService.getCurrentUser(accessToken);

//   expect(userResponse.status()).toBe(200);

//   const userBody = await userResponse.json();
//   console.log(userBody);
//   expect(userBody.username).toBe('emilys');
//   expect(userBody.email).toBeDefined();
// });


// test('GET - Fetch current authenticated user', async ({
//   authManager,
//   authService,
// }) => {
//   const accessToken = await authManager.getAccessToken({
//     username: 'emilys',
//     password: 'emilyspass',
//   });

//   const userResponse = await authService.getCurrentUser(accessToken);

//   expect(userResponse.status()).toBe(200);

//   const userBody = await userResponse.json();

//   expect(userBody.username).toBe('emilys');
//   expect(userBody.email).toBeDefined();
// });

test('GET - Fetch current authenticated user', async ({
  workerAuthManager,
  workerAuthService,
}) => {
  const accessToken = await workerAuthManager.getAccessToken({
    username: 'emilys',
    password: 'emilyspass',
  });

  const userResponse = await workerAuthService.getCurrentUser(accessToken);

  expect(userResponse.status()).toBe(200);

  const userBody = await userResponse.json();

  expect(userBody.username).toBe('emilys');
  expect(userBody.email).toBeDefined();
});


test('GET - Fetch current authenticated user again', async ({
  workerAuthManager,
  workerAuthService,
}) => {
  const accessToken = await workerAuthManager.getAccessToken({
    username: 'emilys',
    password: 'emilyspass',
  });

  const response = await workerAuthService.getCurrentUser(accessToken);

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.username).toBe('emilys');
});