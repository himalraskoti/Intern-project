function assertNonEmpty(value, fieldName) {
  if (value === undefined || value === null || String(value).trim() === '') {
    const error = new Error(`${fieldName} is required`);
    error.statusCode = 400;
    throw error;
  }
  return String(value).trim();
}

function assertPositiveNumber(value, fieldName) {
  const num = Number(value);
  if (value === undefined || value === null || isNaN(num) || num < 0) {
    const error = new Error(`${fieldName} must be a positive number`);
    error.statusCode = 400;
    throw error;
  }
  return num;
}

module.exports = {
  assertNonEmpty,
  assertPositiveNumber,
};
