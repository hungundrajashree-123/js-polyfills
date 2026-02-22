function myMap(arr,callback){
    const result = [];
    for(let i=0;i<arr.length;i++){
        result.push(callback(arr[i],i,arr));
    }
    return result;
}
//   Example usage
const numbers = [7,8,9];
const output = myMap(numbers, (num) => num * 2);
console.log(output); // Output: [14, 16, 18]

//====Reduce Polyfill====
function myReduce(arr,callback,initialValue){
    let accumulator = initialValue;
    for(let i=0;i<arr.length;i++){
        accumulator = callback(accumulator,arr[i],i,arr);
    }
    return accumulator;
}
//   Example usage
const sum = myReduce(numbers, (acc, num) => acc + num, 0);
console.log(sum); // Output: 24

//====forEach Polyfill====
function myForEach(arr,callback){
    for(let i=0;i<arr.length;i++){
        callback(arr[i],i,arr);
    }
}
//   Example usage
myForEach(numbers, (num,index)=> {
    console.log("Value:",num,"Index:",index);
}); // Output: Value: 7 Index: 0, Value: 8 Index: 1, Value: 9 Index: 2