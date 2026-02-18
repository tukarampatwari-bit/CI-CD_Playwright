import logger from './logger.js';

/**
 * Utility class for API testing
 */
export class APIUtils {
  /**
   * Make HTTP GET request
   */
  static async get(page, url, headers = {}) {
    logger.info(`Making GET request to: ${url}`);
    const response = await page.request.get(url, { headers });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers(),
    };
  }

  /**
   * Make HTTP POST request
   */
  static async post(page, url, data, headers = {}) {
    logger.info(`Making POST request to: ${url}`);
    const response = await page.request.post(url, {
      data,
      headers,
    });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers(),
    };
  }

  /**
   * Make HTTP PUT request
   */
  static async put(page, url, data, headers = {}) {
    logger.info(`Making PUT request to: ${url}`);
    const response = await page.request.put(url, {
      data,
      headers,
    });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers(),
    };
  }

  /**
   * Make HTTP DELETE request
   */
  static async delete(page, url, headers = {}) {
    logger.info(`Making DELETE request to: ${url}`);
    const response = await page.request.delete(url, { headers });
    return {
      status: response.status(),
      body: await response.json(),
      headers: response.headers(),
    };
  }

  /**
   * Intercept and log network requests
   */
  static setupNetworkInterception(page) {
    page.on('request', (request) => {
      logger.debug(`Request: ${request.method()} ${request.url()}`);
    });

    page.on('response', (response) => {
      logger.debug(`Response: ${response.status()} ${response.url()}`);
    });
  }
}
