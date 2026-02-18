/**
 * Test data for login scenarios
 */
export const loginTestData = {
  // Valid credentials
  validUser: {
    username: 'tukaram.patwari+01@thinkitive.com',
    password: 'Tuka@9849',
    description: 'Valid user credentials',
  },

  // Invalid credentials
  invalidUsername: {
    username: 'invalid.user@thinkitive.com',
    password: 'Tuka@9849',
    description: 'Invalid username',
    expectedError: 'Invalid credentials',
  },

  invalidPassword: {
    username: 'tukaram.patwari+01@thinkitive.com',
    password: 'WrongPassword123',
    description: 'Invalid password',
    expectedError: 'Invalid credentials',
  },

  emptyUsername: {
    username: '',
    password: 'Tuka@9849',
    description: 'Empty username',
    expectedError: 'Username is required',
  },

  emptyPassword: {
    username: 'tukaram.patwari+01@thinkitive.com',
    password: '',
    description: 'Empty password',
    expectedError: 'Password is required',
  },

  bothEmpty: {
    username: '',
    password: '',
    description: 'Both username and password empty',
    expectedError: 'Username and password are required',
  },

  // Edge cases
  sqlInjection: {
    username: "admin' OR '1'='1",
    password: "password' OR '1'='1",
    description: 'SQL Injection attempt',
    expectedError: 'Invalid credentials',
  },

  specialCharacters: {
    username: 'user@test.com<script>alert("xss")</script>',
    password: 'password123<img src=x onerror="alert(1)">',
    description: 'XSS injection attempt',
    expectedError: 'Invalid credentials',
  },

  veryLongInput: {
    username: 'a'.repeat(1000) + '@thinkitive.com',
    password: 'b'.repeat(1000),
    description: 'Very long input strings',
    expectedError: 'Input exceeds maximum length',
  },
};

/**
 * Test data for different environments
 */
export const environmentTestData = {
  dev: {
    baseURL: 'https://dev.nulogic-ehr.com',
    credentials: {
      username: 'dev.user@thinkitive.com',
      password: 'DevPassword123',
    },
  },
  staging: {
    baseURL: 'https://staging.nulogic-ehr.com',
    credentials: {
      username: 'staging.user@thinkitive.com',
      password: 'StagingPassword123',
    },
  },
  prod: {
    baseURL: 'https://qa.nulogic-ehr.com',
    credentials: {
      username: 'tukaram.patwari+01@thinkitive.com',
      password: 'Tuka@9849',
    },
  },
};
