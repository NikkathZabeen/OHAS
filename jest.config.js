/** @type {import('jest').Config} */
module.exports = {
    testEnvironment: "node",
    testMatch: ["**/tests/**/*.test.js"],
    // Print individual test results and file names
    verbose: true,
    collectCoverage: true,
    coverageReporters: ["text", "lcov"]
};
