const environments = {
    test: {
        baseURL: 'https://dummyjson.com'
    }
    // ,
    // prod: {
    //     baseURL: 'https://dummyjson.com'
    // },
    // stag: {
    //     baseURL: 'https://dummyjson.com'
    // }
}

const currentEnvironment = process.env.TEST_ENV || 'test';

export default environments[currentEnvironment];