import { describe } from 'node:test';
import sum from './sum.js';

describe('sum function', () => {

    test('sum of 2 and 3 should be 5', () => {
    const result = sum(2, 3);
    expect(result).toBe(5);
});

test('sum of -1 and 1 should be 0', () => {
    const result = sum(-1, 1);
    expect(result).toBe(0);
});

test("sum should be 1" ,() =>{
    const result = sum(0,1);
    expect(result).toBe(1);
});
})