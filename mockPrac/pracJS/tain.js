// 1. Find the first non-repeating character
// Input: "swiss" → Output: "w"

// function nonRepeatChar(str){

//     let char={}
//     for(let i of str){

//         char[i]=(char[i]||0)+1
//     }
//     for(let i=0;i<str.length;i++){

//         if(char[str[i]]==1){
//           return str[i]

//         }
//     }

// }

// console.log(nonRepeatChar("swiss"));

// 2. Find the longest substring without repeating characters

// Input: "abcabcbb" → Output: "abc"

// function longestSubstring(str){

//  let word=str.split("");
//  let current=[];
//  let longest=[];

//  for(let char of word){

//     if(current.includes(char)){
//         let idx=current.indexOf(char);
//         current=current.slice(idx+1);
//     }

//     current.push(char);
//     if(current.length>longest.length){
//         longest=[...current]
//     }
//  }
//  return longest

// }

// console.log(longestSubstring("abcdfbcdbcdbcdefg"));

// 3. Merge two sorted arrays without using .sort()

// Input: [1,3,5] and [2,4,6] → Output: [1,2,3,4,5,6]

// function mergeTwoSorted(a,b){

// let first=[...a];
// let second=[...b]
// let i=0
// let merged=[]
// while(first.length >0 && second.length>0){
//     if(first[i]<second[i]){
//        merged.push(first.shift());
//     }else{
//         merged.push(second.shift())
//     }
//     console.log(merged);

// }

// return merged.concat(first).concat(second)
// }

// console.log(mergeTwoSorted([1,3,5],[2,4,6] ));

// function mergeSorted(a, b) {
//   let i = 0, j = 0;
//   let merged = [];

//   while (i < a.length && j < b.length) {
//     if (a[i] < b[j]) {
//       merged.push(a[i]);
//       i++;
//     } else {
//       merged.push(b[j]);
//       j++;
//     }
//   }

//   return merged.concat(a.slice(i)).concat(b.slice(j));
// }

// Method	Time Complexity	Space	Verdict
// Using shift()	❌ O((n + m)²)	O(n + m)	❌ Very Slow
// Two-pointer	✅ O(n + m)	O(n + m)	⭐ Best & most efficient

// 4. Print count of pairs whose sum is equal to K

// Input: [1, 5, 7, 1], K = 6 → Output: 2

// function countOfPairs(arr,k){

//     let count=0
//     for(let i=0;i<arr.length;i++){
//         for(let j=i+1;j<arr.length;j++){
//   if(arr[i]+arr[j]==k){
//           count +=1
//         }
//         }

//     }
// return count;

// }

// console.log(countOfPairs([1, 5, 7, 1],6));

// function countPairs(arr, k) {
//   let map = {};
//   let count = 0;

//   for (let num of arr) {
//     let target = k - num;

//     if (map[target]) {
//       count += map[target];
//     }

//     map[num] = (map[num] || 0) + 1;

//   }

//   return count;
// }

// console.log(countPairs([1, 5, 7, 1], 6));

// 5. Return all elements that appear more than once

// Input: [1,2,3,2,1,5] → Output: [1,2]

// function max(arr){

// let num ={};

// let res=new Set()

// for(let i of arr){
//   num[i]=(num[i] || 0 ) + 1;
// }

// for(let i=0;i<arr.length;i++){
//       if(num[arr[i]] >1){
//   res.add(arr[i])
//       }
// }
//   return Array.from(res);

// }

// console.log(max([1,2,3,2,1,5]));

// function findDuplicates(arr) {
//   let map = {};
//   let result = [];

//   for (let n of arr) {
//     map[n] = (map[n] || 0) + 1;
//   }

//   for (let key in map) {
//     if (map[key] > 1) {
//       result.push(Number(key));
//     }
//   }

//   return result;
// }

// console.log(findDuplicates([1,2,3,2,1,5]));

// 6. Rotate array by K positions

// Input: [1,2,3,4,5], k = 2 → Output: [4,5,1,2,3]

// function Rotate(arr,k){

//  k=k%arr.length;
//  return arr.slice(-k).concat(arr.slice(0,-k))

// }

// console.log(Rotate([1,2,3,4,5],2));

// 7. Move all zeros to the end

// Input: [0,1,0,3,12] → Output: [1,3,12,0,0]

// function moveToZeroes(arr){

//   let num=[]
//   for(let i of arr){
//       if(i<1){
//       num.unshift(i)
//       }
//       else{
//         num.push(i)
//       }
//   }

//   return num
// }
// console.log(moveToZeroes([0,1,0,3,12]));

// function moveZeroes(arr) {
//   let j = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//       [arr[i], arr[j]] = [arr[j], arr[i]];
//       j++;
//     }
//   }

//   return arr;
// }

// console.log(moveZeroes([0,1,0,3,12]));

// 8. Flatten a nested array without using flat()

// Input: [1, [2, [3, 4]], 5] → Output: [1,2,3,4,5]

// function flatee(arr){

// let ans=arr.flat(Infinity);
// console.log(ans);

//   let ans=[]
//   for (let num of arr) {
//     if (Array.isArray(num)) {
//       ans.push(...flatee(num)); // recursive call for deep flatten
//     } else {
//       ans.push(num);
//     }

//   }
// return ans

// }
// console.log(flatee([1, [2, [3, 4]], 5]));

// 9. Implement your own map() function

// myMap([1,2,3], x => x*2) → [2,4,6]

// function myMap(arr){

//   let ans=arr.map((i)=> i*2);
//   return ans

// }
// console.log(myMap([1,2,3]));

// 10. Check if two strings are anagrams

// Input: "listen" , "silent" → Output: true

// function anagrams(a,b){

//  let str1=a.toLowerCase().split("").sort().join("")
//   let str2=b.toLowerCase().split("").sort().join("")

//   return str1==str2

// }
// console.log(anagrams("listen", "silent"));

// O(n log n)

// 11. Find the missing number

// Input: [1,2,4,5] → Output: 3;

// function findMissing(arr){

// let n=arr.length+1;
// let num=(n*(n+1))/2

// let actual= arr.reduce((acc,curr)=>acc+curr,0);

// return num-actual

// }

// console.log(findMissing([1,2,4,5]));

// 12. Remove duplicates from an array (3 ways)

// Without using Set

// function removeDuplicates(arr){
// let num=[]
// for(let i=0;i<arr.length;i++){
// if(!num.includes(arr[i])){
//    num.push(arr[i])
// }

// }
// console.log(num);

// }

// console.log(removeDuplicates([1,2,4,5,2,2,4,3,5,6,7,8,1]));

// function removeDuplicates(arr){
//   let seen = {};
//   let result = [];

//   for(let num of arr){
//     if(!seen[num]){
//       seen[num] = true;
//       result.push(num);
//     }

//   }
//   return result;
// }

// console.log(removeDuplicates([1,2,4,5,2,2,4,3,5,6,7,8,1]));

// 13. Find second largest number

// Input: [1,5,2,9,7] → Output: 7

// function secondLargestNum(arr) {
// let first = -Infinity;
//   let second = -Infinity;

//   for (let i = 1; i < arr.length; i++) {
//     if (first < arr[i]){
//       second = first;
//       first = arr[i];
//     }
//     else if(arr[i] !== first && arr[i] > second){
//      second = arr[i];
//     }
 
    
//   }

//   return second;
// }
// console.log(secondLargestNum([1, 5, 2, 9, 7]));

// 14. Implement a debounce function

// Typing search box example.


// function debounceee(fn,delay){

//   let timer;

//   return function(...args){
//     clearTimeout(timer);

//     timer=setTimeout(()=>{
//         fn.apply(this,args)
//     },delay)
//   }

// }
// console.log(debounceee());


// 15. Implement a throttle function

// Scroll event example.


// function throttle(fn, delay) {
//   let last = 0;

//   return function (...args) {
//     const now = Date.now();
//     if (now - last >= delay) {
//       fn.apply(this, args);
//       last = now;
//     }
//   };
// }

// // Real Life Example: Scroll Listener
// function handleScroll() {
//   console.log("Scroll position:", window.scrollY);
// }

// window.addEventListener("scroll", throttle(handleScroll, 300));


// 16. Convert nested object to a single-depth object

// Input:

// { a: 1, b: { c: 2, d: 3 } }
// { a:1, "b.c":2, "b.d":3 }

// function nestedObj(obj,parentKey="",ans={}){


//  for(let key in obj){
//   let newKey=parentKey?parentKey + "." + key: key;


//   if(typeof obj[key] == "object" && obj[key] !==null){

//     nestedObj(obj[key],newKey,ans)
//   }else{
//   ans[newKey] = obj[key]
//   }

//  }
// return ans
// }
// console.log(nestedObj({ a: 1, b: { c: 2, d: 3 } }));


// 17. Implement deep clone

// Without using JSON methods.


// 18. Find frequency of each character

// Input: "banana" →
// Output: {b:1, a:3, n:2}

// function frequencyChar(arr){

//   let char={};

//   for(let i of arr){
//     char[i] =(char[i] || 0) +1
//   }
// return char
  
// }
// console.log(frequencyChar("banana"));



// 19. Reverse words in a sentence


// let word="I love JavaScript"

// let ans=word.split(" ").reverse().join(" ");

// console.log(ans);


// Input: "I love JavaScript" →
// Output: "JavaScript love I"

// 20. Convert array into chunks

// Input: [1,2,3,4,5,6], size=2 →
// Output: [[1,2],[3,4],[5,6]]


// function arraytoChunks(arr,size){

//   let res=[]
//    for(let i=0;i<arr.length;i+=size){

//     let ans=arr.slice(i,i+size);
//     res.push(ans)

//    }
//    console.log(res);
   

// }
// console.log(arraytoChunks([1,2,3,4,5,6],2));





















