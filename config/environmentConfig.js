import dotenv from 'dotenv';

dotenv.config();

const environments = {
  dev: {
    baseURL: 'https://dev.nulogic-ehr.com',
    username: process.env.DEV_USERNAME || 'dev.user@thinkitive.com',
    password: process.env.DEV_PASSWORD || 'DevPassword123',
    timeout: 10000,
  },
  staging: {
    baseURL: 'https://staging.nulogic-ehr.com',
    username: process.env.STAGING_USERNAME || 'staging.user@thinkitive.com',
    password: process.env.STAGING_PASSWORD || 'StagingPassword123',
    timeout: 15000,
  },
  prod: {
    baseURL: 'https://qa.nulogic-ehr.com',
    username: process.env.PROD_USERNAME || 'tukaram.patwari+01@thinkitive.com',
    password: process.env.PROD_PASSWORD || 'Tuka@9849',
    timeout: 20000,
  },
};

export const getEnvironmentConfig = (env = 'dev') => {
  return environments[env] || environments.dev;
};

export default environments;
