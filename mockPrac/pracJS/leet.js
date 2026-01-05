// function reverseWords(s) {

// }

// reverseWords("the sky is blue")

// function searchElement(matrix, target) {
//     for(let i=0; i<matrix.length; i++) {
//         for(let j=0; j<matrix[i].length; j++) {
//             if(matrix[i][j] === target) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

// let matrix = [
//   [1,3,5,7],
//   [10,11,16,20],
//   [23,30,34,60],
//   [70,80,90,100]
// ];

// console.log(searchElement(matrix,11));

// function searchRotatedArray(nums, target) {
//     // Your implementation here
//   for (let i = 0; i < nums.length; i++){
//         if (nums[i]== target) {
//         return i
//        }
//     }
// return -1
// }

// console.log(searchRotatedArray([4,8,6,7,9,2,3,5],5));

// function combinationSum(candidates, target) {
//   const result = [];

//   function backtrack(start, currentCombo, total) {
//     // ✅ Base case 1: sum == target → add to result
//     if (total === target) {
//       result.push([...currentCombo]);
//       return;
//     }

//     // 🚫 Base case 2: sum > target → stop exploring
//     if (total > target) return;

//     // 🔁 Explore candidates
//     for (let i = start; i < candidates.length; i++) {
//       currentCombo.push(candidates[i]); // choose
//       backtrack(i, currentCombo, total + candidates[i]); // not i+1 (can reuse same number)
//       currentCombo.pop(); // backtrack
//     }
//   }

//   backtrack(0, [], 0);
//   return result;
// }

// // Example:
// console.log(combinationSum([2, 3, 6, 7], 7));
// // 👉 Output: [ [2, 2, 3], [7] ]

// function JSONStringify(value) {

//     if(value==null){
//         return "null"
//     }
//     let type= typeof value;

//     if(type == "string"){
//         return `"${value}"`
//     }
//     if(type=="number" || type == "boolean"){
//           return String(value)
//     }

//    if(Array.isArray(value)){
//     let elements=value.map((el)=>{
//         el==undefined || el =="function" ? "null ": JSONStringify(el)
//     })
//            return `[${elements.join(",")}]`
//    }

//    if(type =="object"){
//     const keys =Object.keys(value);

//     const keyValuePairs=keys.filter((key)=>{
//         const v=value[key];
//         return !(v === undefined || typeof v==="function")
//     }).map((key)=> `"${key}":${JSONStringify(value[key])}`)
//       return `{${keyValuePairs.join(",")}}`;
//    }

// }

// // For debugging:
// console.log(JSONStringify("hello")); // → '"hello"'
// console.log(JSONStringify([1, "a", null])); // → '[1,"a",null]'
// console.log(JSONStringify({ a: 1, b: "hi", c: null })); // → '{"a":1,"b":"hi","c":null}'

// function generatePyramid(n) {
//   // your solution here

//   if (n <= 0) {
//   return [];
//   }
//   if (n === 1) {
//   return ["*"];
// }
// let result=[];

// for(let i=1;i<=n; i++){
// let spaces=" ".repeat(n-i);
// let stars="*".repeat(2*i -1);
// result.push(spaces + stars + spaces);

// }
// return result;
// }
// console.log(generatePyramid(5));

// function SquarePattern(n) {
//   let row = "";
//   for (let i = 1; i <= n; i++) {
//     row = "";
//     for (let j = 1; j <= n; j++) {
//       row += "* ";
//     }
//     console.log(row);
//   }
// }

// SquarePattern(4);

// function RightAngledTriangle(n) {
//   let row = "";

//   for (let i = 1; i <= n; i++) {
//     row = "";
//     for (let j = 1; j <= i; j++) {
//       row += "*";
//     }
//     console.log(row);
//   }
// }

// RightAngledTriangle(5);

// function InvertedRightAngledTriangle(n) {

//     let row="";

//     for(let i=n;i>=1;i--){
//         row="";
//         for(let j=1;j<=i;j++){
//             row +="*"
//         }
//         console.log(row);
//     }

// }

// InvertedRightAngledTriangle(5);

// function AlphabetTriangle(n){

//     let row="";
//     for(let i=1;i<=n;i++){
//         row="";
//         let charCode=65; // ASCII code for 'A'
//         for(let j=1;j<=i;j++){
//             row += String.fromCharCode(charCode);
//             charCode++;
//         }
//         console.log(row);
//     }
// }
// AlphabetTriangle(7)

// function NumberTriangle(n){
// let row="";
// for(let i=1;i<=n;i++){
//     row="";
//     for(let j=1;j<=i;j++){
//         row +=j ;

//     }
//     console.log(row);
// }

// }
// NumberTriangle(5)

// function PyramidPattern(n) {
//   let row = "";
//   for (let i = 1; i <= n; i++) {
//     row = "";
//     for(let j=1;j<=n-i;j++){
//         row +=" ";
//     }
//     for(let k=1;k<=2*i-1;k++){
//         row +="*";
//     }
//     console.log(row);
//   }

// }
// PyramidPattern(5);

// function invertedPyramidPattern(n) {

//     let row = "";
//     for(let i=n;i>=1;i--){
//         row="";
//         for(let j=1;j<=n-i;j++){
//             row +=" ";
//         }
//         for(let k=1;k<=2*i-1;k++){
//             row +="*";
//         }
//         console.log(row);

//     }

// }

// console.log(invertedPyramidPattern(5));

// function DiamondPattern(n) {
//     let row = "";
//     // Upper Pyramid
//     for (let i = 1; i <= n; i++) {
//         row = "";
//         for (let j = 1; j <= n - i; j++) {
//             row += " ";
//         }
//         for (let k = 1; k <= 2 * i - 1; k++) {
//             row += "*";
//         }
//         console.log(row);
//     }
//     // Lower Inverted Pyramid
//     for (let i = n - 1; i >= 1; i--) {
//         row = "";
//         for (let j = 1; j <= n - i; j++) {
//             row += " ";
//         }
//         for (let k = 1; k <= 2 * i - 1; k++) {
//             row += "*";
//         }
//         console.log(row);
//     }
// }

// DiamondPattern(5);

// function HollowSquarePattern(n) {
//   for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= n; j++) {
//       if (i === 1 || i === n || j === 1 || j === n) {
//         row += "* ";
//       } else {
//         row += "  ";
//       }
//     }
//     console.log(row);
//   }
// }

// HollowSquarePattern(5);

// function HollowPyramid(n){
// let row=""
//     for(let i=1;i<=n;i++){
//         row=""
//         for(let j=1;j<=n-i;j++){
//             row += "  "
//         }
//         for(let k=1;k <= 2 * i - 1;k++){
//             if(i==1 || k==1 || i==n  || k === 2 * i - 1  ){
//                 row += "* "
//             }
//             else{
//                 row += "  "
//             }
//         }
//         console.log(row);   
//     }
// }

// HollowPyramid(5)



// function HourglassPattern(n){

//      let row="";

//      for(let i=n;i>=1;i--){
//         row=""
//         for(let j=1;j<=n-i;j++){
//             row += " "
//         }
//         for(let k=1;k<=2*i-1;k++){
//             row += "*"
//         }
//         console.log(row);
        
//      }

//      for(let i=2;i<=n;i++){
//         row=""
//         for(let j=1;j<=n-i;j++){
//             row += " "
//         }
//         for(let k=1;k<=2*i-1;k++){
//             row += "*"
//         }
//         console.log(row);
        
//      }

// }

// HourglassPattern(5)


// function PascalsTriangle(n){

//     let str="";

//     for(let i=1;i<=n;i++){
      
//         str="";
//         let coeff=1;
//         for(let j=1;j<=n-i;j++){
//             str +=" ";
//         }   
//         for(let k=1;k<=i;k++){
//             str += coeff + " ";
//             coeff = coeff * (i - k) / k;
//         }
//     console.log(str);
    
//     }

// }

// console.log(PascalsTriangle(5));

// *       *
//  *     *
//   *   *
//    * *
//     *




// function findSingleElement(arr) {

//     let unique = {};

//     for (let char of arr) {
//         unique[char]=(unique[char] || 0) +1
//     }

//    for(let num of arr){
//     if(unique[num]==1){
//         return num
//     }
//    }    
// return -1
// }

// console.log(findSingleElement([1, 1, 2]));


// function lengthOfLongestSubstring(s) {
//     // Your implementation
//     let curr =[];
//     let maxLen =0;
//     let long=null
//     for(let char of s){
//       if(curr.includes(char)){
//         let letter=curr.indexOf(char);
//         curr = curr.slice(letter+1)
//       }
//       curr.push(char);
//       if(curr.length>maxLen){
//           maxLen = curr.length;
//           long=curr
//       }
//     }
//     console.log(long.join(""));
    
//     return maxLen
// }
// console.log(lengthOfLongestSubstring("abcabcbb"));


// function LongestSubstring(s) {
//   let word = s.split("");
//   let current = [];
//   let longest = [];

//   for (let char of word) {
//     if (current.includes(char)) {
//       const idx = current.indexOf(char);
//       // remove up to duplicate
//       current = current.slice(idx + 1)
//     }
//     current.push(char);

//     // update longest if current is longer
//     if (current.length > longest.length) {
//       longest = [...current];
    
//     }
//   }

//   return longest.join("");
// }

// console.log(LongestSubstring("abcabcbb")); // 👉 "abc"
// console.log(LongestSubstring("bbbbb"));    // 👉 "b"
// console.log(LongestSubstring("pwwkew")); // 👉 "wke"



// function flattenArrayIterative(arr) {
//   let stack = [...arr]; // copy initial array
//   let result = [];
//   while (stack.length > 0) {
//     const next = stack.pop();
//     if (Array.isArray(next)) {
//       stack.push(...next);
//       console.log(stack);
      
//     } else {
//       result.push(next);
//     }
//   }
//   return result.reverse(); // reverse because stack reverses order
// }

// let input = [1, [2, [3, 4], 5], 6];
// console.log(flattenArrayIterative(input));



// function mergeSort(arr){
//     // return arr.sort((a,b)=>a-b)




// }

// console.log(mergeSort([5, 3, 8, 4, 2]));




// function charFrequency(str) {   

//     let ans={};

//     for(let i of str){
//         ans[i]=(ans[i] || 0) +1
//     }
// console.log(ans);

// }

// console.log(charFrequency("success"));






// Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
// Output: [["eat","tea","ate"], ["tan","nat"], ["bat"]]


//  function groupAnagrams(arr){

//     let map=new Map();

//     for(let word of arr){
//         let sorted=word.split("").sort().join("");
//        if(!map.has(sorted)){
//             map.set(sorted,[])
//        }
//        map.get(sorted).push(word)
        
//     }
//     return [...(map.values())]
// }


// console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));


















