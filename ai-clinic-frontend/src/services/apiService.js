// src/services/apiService.js

/**
 * Generic fetch wrapper for API calls
 * @param {string} url - API endpoint
 * @param {object} options - fetch options (method, headers, body)
 * @returns {Promise<any>} - resolves with JSON data
 */
export const apiRequest = (url, options = {}) => {
  return new Promise((resolve, reject) => {
    fetch(`http://localhost:3000${url}`, options)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => resolve(data))
      .catch((err) => {
        console.error("API Error:", err.message);
        reject(err);
      });
  });
};