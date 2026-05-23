'use strict';

function createBadRequest(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function parseNumber(value, parameterName) {
  if (value === undefined || value === null || value === '') {
    throw createBadRequest(`Missing query parameter: ${parameterName}`);
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    throw createBadRequest(`Invalid number for parameter: ${parameterName}`);
  }

  return number;
}

function sum(a, b) {
  return parseNumber(a, 'a') + parseNumber(b, 'b');
}

module.exports = {
  parseNumber,
  sum
};

