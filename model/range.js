const range1_7 = new Range(1, 6);
console.log(range1_7);
// let iterator = range1_7[Symbol.iterator]()
// let res = iterator.next();
// while (!res.done) {
//     console.log(res.value);
//     res = iterator.next();
// }
console.log('=== for-of ===')
for(const num of range1_7){
    console.log(num);
}
console.log('=== Array.from ===')
const arr1_7 = Array.from(range1_7);
console.log(arr1_7);
console.log(arr1_7);


function Range(from, to) {
    this.from = from;
    this.to = to;
    this[Symbol.iterator] = function () {
        return {
                current: from,
            last: to,
            next: function () {
                if (this.current <= this.last) {
                    return {
                        done: false,
                        value: this.current++
                    }
                } else {
                    return {
                        done: true
                    }
                }
            }
        }
    }
}
