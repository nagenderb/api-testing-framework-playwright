class UsersService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async getAllUsers() {
    return await this.apiClient.get('/users');
  }

  async getUserById(userId) {
    return await this.apiClient.get(`/users/${userId}`);
  }
}

export default UsersService;