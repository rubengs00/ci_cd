'use strict';

const { parseNumber, sum } = require('../src/math');

describe('math helpers', () => {
  test('parseNumber converts valid numeric strings', () => {
    expect(parseNumber('10.5', 'a')).toBe(10.5);
  });

  test('parseNumber rejects missing values', () => {
    expect(() => parseNumber('', 'a')).toThrow('Missing query parameter: a');
  });

  test('parseNumber rejects non numeric values', () => {
    expect(() => parseNumber('abc', 'a')).toThrow('Invalid number for parameter: a');
  });

  test('sum adds two query parameter values', () => {
    expect(sum('2', '3')).toBe(5);
  });
});

