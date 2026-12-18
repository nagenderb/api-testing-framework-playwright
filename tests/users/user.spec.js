
import { test, expect } from '../../framework/fixtures/api.fixture.js';

test('GET - Fetch all users', async ({ usersService }) => {
  const response = await usersService.getAllUsers();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.users).toBeDefined();
  expect(responseBody.users.length).toBeGreaterThan(0);
});



test('GET - Fetch non-existing user', async ({ usersService }) => {
  const response = await usersService.getUserById('999999');
  console.log(await response.json());  
  expect(response.status()).toBe(404);
  
  //All three assertions below are valid and will pass
  expect(await response.json()).toEqual({message:"User with id '999999' not found"});
  expect(await response.json()).toHaveProperty('message');
  expect(await response.json()).toHaveProperty('message',"User with id '999999' not found");
});
