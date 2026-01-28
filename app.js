
// rəqəmləri və stringləri ayırın
// ən böyük və ən kiçik rəqəmi tapın

// const arr = [1, 2, ["34", "salam", ["b", "a", "23"], 342, "45"], "test"];
// const numbers = arr.flat(Infinity).filter((item) => typeof item === "number");
// console.log("Reqemler", numbers);
// const strings = arr.flat(Infinity).filter((item) => typeof item === "string");
// console.log("Stringler" ,strings);


// const maxnumber = Math.max(...numbers)
// console.log("en boyuk reqem ", maxnumber)
// const minnumber = Math.min(...numbers  )
// console.log("en kicik reqem ", minnumber)


// ==================================2==============================2===================================

// Type-lara görə ayırın

// const arr = [1, "2", true, [false, "hello", [3, null]], undefined];
// const result = {
//     numbers: [],
//     strings: [],
//     booleans: []
// }
// arr.flat(Infinity).forEach(item => {
//     if (typeof item === "number") result.numbers.push(item);
//     if (typeof item === "string") result.strings.push(item);
//     if (typeof item === "boolean") result.booleans.push(item);
//   });

// console.log(result);

// ================================== 3==============================3===================================

// yalniz cüt ədədləri geriyə qaytarın

// const arr = [1, [2, [3, 4, [5, 6]]], "7", 8];
// const result = arr.toString().split(",").filter(item =>  item  % 2 === 0);
// console.log(result)

// // ================================= 4==============================4===================================

// bayaq tapdığınız cüt ədədlərin cəmini qaytaran funksiya yazın

//  const result  = [2,4,6,8];
//  const sum = result.reduce((number, item) => number + item, 0);
//  console.log(sum)

// ================================= 5==============================5===================================

// Array-də boşluqları sil

// const text = [0, false, "", null, undefined, "js", 5]
// const result = text.filter(item => item !== "");
// console.log(result);

// ================================= 6==============================6===================================

//  Object-i array-ə çevir

// const obj = {
//   a: 1,
//   b: 2,
//   c: 3
// };


// [
//   ["a",1],
//   ["b",2],
//   ["c",3]
// ]

// let result =[];
// for (let key in obj) {
//   result.push([key, obj[key]])
// }
// console.log(result);

// ================================= 7==============================7===================================

// Nested object-dən key-ləri çıxart

// const obj = {
//   a: 1,
//   b: {
//     c: 2,
//     d: {
//       e: 3
//     }
//   }
// };

// const keys = (obyekt) =>
//   Object.values(obyekt).reduce((o, value) =>o.concat(typeof value === "object" && value !== null ? keys(value): []),
//     Object.keys(obyekt)
//   );
// console.log(keys(obj));


// ================================= 8==============================8===================================

// en uzun stringi tapin

// const arr = ["js", ["frontend", ["react", "nodejs"]], "api"]
// let result = arr.toString().split(",").sort((a, b) => b.length - a.length)[0];
// console.log(result);

// ================================= 9==============================9===================================

