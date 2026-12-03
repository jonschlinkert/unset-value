/*!
 * unset-value <https://github.com/jonschlinkert/unset-value>
 *
 * Copyright (c) 2015, 2017, Jon Schlinkert.
 * Released under the MIT License.
 */

'use strict';

var isObject = require('isobject');
var has = require('has-value');

const isUnsafeKey = key => {
  return key === '__proto__' || key === 'constructor' || key === 'prototype';
};

const validateKey = key => {
  if (isUnsafeKey(key)) {
    throw new Error(`Cannot set unsafe key: "${key}"`);
  }
};

/** Split a dotted path, rejoining segments escaped with `\.` (like get-value). */
const splitPath = prop => {
  var segs = prop.split('.');
  var keys = [];
  for (var i = 0; i < segs.length; i++) {
    var seg = segs[i];
    while (seg.slice(-1) === '\\' && i + 1 < segs.length) {
      seg = seg.slice(0, -1) + '.' + segs[++i];
    }
    keys.push(seg);
  }
  return keys;
};

module.exports = function unset(obj, prop) {
  if (!isObject(obj)) {
    throw new TypeError('expected an object.');
  }

  var isArray = Array.isArray(prop);

  if (!isArray && obj.hasOwnProperty(prop)) {
    delete obj[prop];
    return true;
  }

  if (has(obj, prop)) {
    var keys = isArray ? prop.slice() : splitPath(prop);
    var last = keys.pop();
    while (keys.length) {
      prop = keys.shift();
      validateKey(prop);
      obj = obj[prop];
    }
    return (delete obj[last]);
  }
  return true;
};
