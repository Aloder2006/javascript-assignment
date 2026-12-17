const mongoose = require('mongoose');
const { AppError } = require('./error');

function objectId(value, name) {
  if (typeof value !== 'string' || !mongoose.isObjectIdOrHexString(value)) {
    throw new AppError(400, `${name} must be a valid ObjectId`);
  }
  return new mongoose.Types.ObjectId(value);
}

function pick(body, fields) {
  return Object.fromEntries(fields.filter(key => Object.hasOwn(body || {}, key))
    .map(key => [key, body[key]]));
}

function text(value, name) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(400, `${name} must be a nonempty string`);
  }
  return value;
}

function pageNumber(value, name, fallback, max) {
  if (value === undefined) return fallback;
  if (typeof value !== 'string' || !/^\d+$/.test(value) || +value < 1 || +value > max) {
    throw new AppError(400, `${name} must be an integer between 1 and ${max}`);
  }
  return Number(value);
}

module.exports = { objectId, pick, text, pageNumber };
