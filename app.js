// Sample application with intentional compliance issues
const email = "user@example.com"; // Hardcoded PII
const apiKey = "hardcoded_test_key_not_real"; // Hardcoded secret

function processData(data) {
  console.log("Processing:", data);
  return data;
}

module.exports = { processData };
