import { Fibonacci } from '../model/fibonacci.js';
import {describe, expect, test} from "@jest/globals";
// import {describe, expect, test} from '@jest/globals';

describe('Fibonacci', () => {
    test('quantity = 1', () => {
        const fib = new Fibonacci(1);
        expect(Array.from(fib)).toEqual([1])
    })

    test('quantity = 2', () => {
        const fib = new Fibonacci(2);
        expect(Array.from(fib)).toEqual([1, 1])
    })

    test('quantity = 3', () => {
        const fib = new Fibonacci(3)
        expect(Array.from(fib)).toEqual([1, 1, 2])
    })

    test('quantity = 4', () => {
        const fib = new Fibonacci(4)
        expect(Array.from(fib)).toEqual([1, 1, 2, 3])
    })

    test('quantity = 8', () => {
        const fib = new Fibonacci(8)
        expect(Array.from(fib)).toEqual([1, 1, 2, 3, 5, 8, 13, 21])
    })
})