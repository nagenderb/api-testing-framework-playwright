
class ApiClient {
    /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
    constructor(request) {
        this.request = request;
    }
    /**
     * @param {string} endpoint
     * @param {object} [options]
     * @returns {Promise<import('@playwright/test').APIResponse>}
     */
    async get(endpoint, options = {}) {
        return await this.request.get(endpoint, options);
    }



    async put(endpoint, data, options = {}) {
    return await this.request.put(endpoint, {
        ...options,
        data,
    });
    }


    /**
     * @param {string} endpoint
     * @param {object} data
     * @param {object} [options]
     * @returns {Promise<import('@playwright/test').APIResponse>}
     */
    async post(endpoint, data, options = {}) {
    return await this.request.post(endpoint, {
        ...options,
        data,
    });
    }


    /**
     * @param {string} endpoint
     * @param {object} data
     * @param {object} [options]
     * @returns {Promise<import('@playwright/test').APIResponse>}
     */
    async patch(endpoint, data, options = {}) {
    return await this.request.patch(endpoint, {
        ...options,
        data,
    });
    }



    async delete(endpoint, options = {}) {
    return await this.request.delete(endpoint, options);
    }

}


export default ApiClient;
