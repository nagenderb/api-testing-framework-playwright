import ApiClient from '../clients/api-client.js';

class AuthService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async login(credentials) {
    return await this.apiClient.post('/auth/login', credentials);
  }

  async getCurrentUser(accessToken) {
  return await this.apiClient.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
}

export default AuthService;