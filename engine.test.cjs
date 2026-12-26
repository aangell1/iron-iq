const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const source = readFileSync(__dirname+'/index.html','utf8')
    .split('// ENGINE START')[1].split('// ENGINE END')[0];
const predict=Function(source+';return predict')();
test('one step extrapolation recovers flat and linear trends',()=>{
    assert.equal(predict([150,150,150]),150);
    assert.equal(predict([100,105,110]),115);
});
