     const fibonacci8 = new Fibonacci(8);
    // [1] = 1 [2] = 1 [n] = [n-1] + [n-2]
    // 1, 1, 2, 3, 5, 8, 13, 21
// const range1_7 = new Range(1, 7);
console.log(fibonacci8);
// console.log(range1_7);

let iterator = fibonacci8[Symbol.iterator]()
let res = iterator.next();
while (!res.done) {
    console.log(res.value);
    res = iterator.next();
}
console.log('=== for-of ===')
// for(const num of range1_7){
//     console.log(num);
// }
for (const num of fibonacci8) {
    console.log(num);
}
// console.log('=== Array.from ===')
// const arr1_7 = Array.from(range1_7);
// console.log(arr1_7);


export function Fibonacci(quantity) {
    // const arrFib = [];
    this.quantity = quantity;
    // arrFib[0] = 1;
    // arrFib[1] = 1;
    this[Symbol.iterator] = function () {
        // const arrFib = [];
        let count = 0;
        let a = 1;
        let b = 1;
        // arrFib[0] = 1;
        // arrFib[1] = 1;
        return {
            // last: to,
            // arrIt: arrFib,
            // arrIt[0]: arrFib[0],
            // arrIt[1]: arrFib[1],
            // i: 0,
            // current: quantity,
            next: function () {
                if (count >= quantity) {
                    return { done: true }
                }

                let value
                if (count === 0 || count === 1) {
                    value = 1
                } else {
                    value = a + b
                    a = b
                    b = value
                }
                count++;
                // if (this.current !== 1 && this.current !== 2 && count < this.current) {
                    return {
                        done: false,
                        // value: arrFib[this.current - 1] + arrFib[this.current - 2]
                        value
                    // }
                    // }
                // else {
                //     return {
                //         done: true,
                        // value: this.quantity++
                    // }
                }
                // if (arrFib[this.current] !== 1 && this.current !== (quantity - 1)) {
                //     return {
                //         done: false,
                //         value: arrFib[this.current - 1] + arrFib[this.current - 2]
                //     }
                // // if (this.current <= this.last) {
                // //     return {
                // //         done: false,
                // //         value: this.current++
                // //     }
                // } else {
                //     return {
                //         done: true
                //     }
                // }
            }
        }
    }
}