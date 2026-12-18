// class AuthManager {
//   constructor(authService) {
//     this.authService = authService;
//     this.accessToken = null;
//   }

//   async getAccessToken(credentials) {
//     if (!this.accessToken) {
//       const response = await this.authService.login(credentials);

//       if (!response.ok()) {
//         throw new Error(
//           `Authentication failed. Status: ${response.status()}`
//         );
//       }

//       const responseBody = await response.json();

//       this.accessToken = responseBody.accessToken;
//     }

//     return this.accessToken;
//   }
// }

// export default AuthManager;


class AuthManager {
  constructor(authService) {
    this.authService = authService;
    this.tokens = new Map();
  }

  async getAccessToken(credentials) {
    const username = credentials.username;

    if (!this.tokens.has(username)) {
      const response = await this.authService.login(credentials);

      if (!response.ok()) {
        throw new Error(
          `Authentication failed. Status: ${response.status()}`
        );
      }

      const responseBody = await response.json();

      this.tokens.set(username, responseBody.accessToken);
    }

    return this.tokens.get(username);
  }
}

export default AuthManager;