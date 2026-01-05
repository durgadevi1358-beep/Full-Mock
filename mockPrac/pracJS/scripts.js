// // 🧩 2. Move Zeroes to End
// function moveZeroes(arr){

//     let pos=0;
//  for(let i=0;i<arr.length;i++){

//     // if(arr[i] ==0 ){
//     //    let newNum   =arr.splice(i,1);
//     //    arr.push(newNum[0]);
//     //    console.log(arr);

//     // }
//        if(arr[i] !== 0) [arr[i], arr[pos++]] = [arr[pos], arr[i]];

// }
// return arr

// }

// console.log(moveZeroes([0,1,0,3,12]));

// 🧩 3. Remove Duplicates from Sorted Array
// function removeDuplicates(nums){

//     let ans=new Set(nums)
//     console.log(ans);
//   let j = 1;
//   for(let i=1;i<nums.length;i++){
//     if(nums[i]!==nums[i-1]) nums[j++]=nums[i];
//   }
//   console.log(nums);
//   return j;
// let result=[]
// let res=nums.filter((curr,index,arr)=> {
//    if( index == arr.indexOf(curr) )
// {
//      result.push(curr)

// }
// }
// )
// return result

// }
// console.log(removeDuplicates([1,1,2,2,3,4,5,5,9,8,7,3])); // 3

// 🧩 4. First Non-Repeating Character
// function firstUniqueChar(s){
// let newArr={};

// for(let i of s){
//     newArr[i] = (newArr[i] || 0) +1
// }
// console.log(newArr);

// for(let i =0;i<s.length;i++)
// {
//     if(newArr[s[i]]==1){
//         return i
//     }
// }

// return -1
// }
// console.log(firstUniqueChar("leetcode")); // 0

// 5. Group Anagrams
// function groupAnagrams(words){
// let map=new Map();

// for(let word of words){
//     let sorted=word.split("").sort().join("")
//     if(!map.has(sorted)){
//         map.set(sorted,[])
//     }

//         map.get(sorted).push(word)

// }
// return Array.from(map.values())

// }
// console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));

// // 🧩 6. Longest Substring Without Repeating Chars

// function lengthOfLongestSubstring(s){

//     let curr=[];
//     let maxLen=0;
// for(let i of s){
// if(curr.includes(i)){
//     let char=curr.indexOf(i);
//     curr=curr.slice(char+1)

// }
// curr.push(i)
// if(curr.length>maxLen){
//     maxLen=curr.length
// }

// }
// return maxLen

// }
// console.log(lengthOfLongestSubstring("abcabcbb")); // 3

// console.log(lengthOfLongestSubstring("bbbbb"));    // 👉 "b"
// console.log(lengthOfLongestSubstring("pwwkew"));

// 🧩 7. Find Intersection of Two Arrays
// function intersection(a,b){

//     let ans=a.filter(x=>b.includes(x))
//     console.log(ans);

//     return [...new Set(ans)]

// }
// console.log(intersection([1,2,2,1],[2,2])); // [2]

// 🧩 8. Reverse Words in a Sentence
// function reverseWords(str){

//     return str.split(" ").reverse().join(" ")
// }
// console.log(reverseWords("I love JavaScript")); // "JavaScript love I"

// function countVowels(str){
// let vowel="aeiou"
// let count=0;

// for(let char of str){
//     if(vowel.includes(char)){
//         count++
//     }
// }
// console.log(count);

// return count

// }

// console.log(countVowels("hello world")); // 3

// // 🧩 10. Majority Element
// function majorityElement(nums){
//   let map=new Map();
// for(let num of nums){

//     if(!map.has(num)){
//         map.set(num,[])
//     }
//     map.get(num).push(num)
// }

// let ans=[...map.values()]
// let max=0;
// let newChar=null
// console.log(ans);

// for(let char of ans){
//     if(char.length>max){
//         max=char.length;
//         newChar=char[0]
//     }
// }
// return newChar

// }
// console.log(majorityElement([2,2,1,1,1,2,2])); // 2

// 🧩 11. Product of Array Except Self

// function productExceptSelf(nums){
//   let n=nums.length, res=Array(n).fill(1);
// //   console.log(n,res); //4, [1,1,1,1]
//     let prefix=1;
//   for(let i=0;i<n;i++){
//     res[i]=prefix;  //[1,1,2,6]
//     prefix*=nums[i];//prefix 24
//   }
// //   console.log(res,prefix);

//   let suffix=1;
//   for(let i=n-1;i>=0;i--){//24
//     res[i] *=suffix; // [24,12,8,6]
//     console.log(res,suffix);// suffix 4
//     console.log(res[i]);
//     suffix *=nums[i] // 12*2
//   }

// }
// console.log(productExceptSelf([1,2,3,4])); // [24,12,8,6]

// 🧩 12. Rotate Array
// function rotate(nums,k){
// k %= nums.length;
// let ans=nums.splice(nums.length-k)
//  nums.unshift(...ans)
// return nums

// }
// console.log(rotate([1,2,3,4,5,6,7],3));

// 🧩 13. Flatten Nested Array (Recursion)
// function flatten(arr){
// //   let result=[];
// //   for(let i of arr){
// //     if(Array.isArray(i)) result.push(...flatten(i));
// //     else result.push(i);
// //   }
// //   return result;

//     let ans=arr.flat(Infinity)

//     console.log(ans);

// }
// console.log(flatten([1,[2,[3,4],5],6]));

// 🧩 14. Palindrome Check

// function isPalindrome(str){

//     str=str.toLowerCase().replace(/[^a-z0-9]/g,"")
//     console.log(str);

//   return str===str.split("").reverse().join("");
// }
// console.log(isPalindrome("A man, a plan, a canal, Panama"));

// 🧩 15. Find Missing Number

// function missingNumber(nums){
//   let n=nums.length;
//   let sum=n*(n+1)/2;
//   return sum - nums.reduce((a,b)=>a+b,0);
// }
// console.log(missingNumber([3,0,1,8,7,2,6,5,])); // 2

// 🧩 16. Max Consecutive Ones
// function maxOnes(nums){

//     let max=0; let count=0;
//     for(let num of nums){
//        if(num==1){
//           count++;
//           max=Math.max(count,max)
//        }else{
//         count=0
//        }
//     }
// return max
// }

// console.log(maxOnes([1,1,0,2,1,1,1,1,1,5]));

// 🧩 17. Find Duplicates
// function findDuplicates(nums){
//   const seen=new Set(), res=new Set();
//   for(let num of nums){
//     if(seen.has(num)) res.add(num);
//     else seen.add(num);
//   }
//   return [...res];
// }
// console.log(findDuplicates([1,2,3,2,4,5,1]));

// 🧩 18. Frequency Counter
// function charFrequency(str){
//   const map=new Map();
//   for(let ch of str) map.set(ch,(map.get(ch)||0)+1);
//   return map;
// }
// console.log(charFrequency("banana"));

// 🧩 19. Find Peak Element
// function findPeak(nums){
//   for(let i=1;i<nums.length-1;i++){
//     if(nums[i]>nums[i-1] && nums[i]>nums[i+1]) return i;
//   }
//   return -1;
// }
// console.log(findPeak([1,2,3,4,4,5,3])); // 2

// 🧩 20. Check Array is Sorted and Rotated
// function checkSortedAndRotated(nums){
//   let count=0;
//   for(let i=0;i<nums.length;i++){

//     if(nums[i]>nums[(i+1)%nums.length]){
//          count++;
//         console.log(count);
//     }
//   }
//   return count<=1;
// }
// console.log(checkSortedAndRotated([3,4,5,1,2])); // true

// 🧩 21. Convert Array of Objects to Single Object

// function arrayToObjects(arr) {
//   let ans = arr.reduce((acc, curr) => {
//     acc[curr.id] = curr.name;
//     return acc;
//   }, {});

//   return ans;
// }

// const users = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
//   { id: 3, name: "Charlie" },
// ];

// console.log(arrayToObjects(users));

// 🧩 22. Find the Longest Word in a Sentence
// function longestWord(sentence) {
//     let words=sentence.split(" ");
// let max=0;
// let ans;
//     for(let word of words){
//        if(word.length>max){
//         max=word.length;
//         ans=word;
//        }
//     }
// return ans

// return sentence.split(" ").reduce((acc,curr)=>acc.length>curr.length?acc:curr)
// }
// console.log(longestWord("I love learning JavaScript everyday")); // JavaScript

// 🧩 23. Find All Pairs with a Given Sum
// function pairSum(arr, target) {
//   const pairs = [];

//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (i !== j && arr[i] + arr[j] == target) {
//         pairs.push([arr[i], arr[j]]);
//       }
//     }
//   }
//   return pairs;
// }

// console.log(pairSum([1, 2, 3, 4, 5], 5));


// 🧩 24. Capitalize First Letter of Each Word
function capitalizeWords(str) {

    let ans=str.split(" ").map(word=>word[0].toUpperCase()+word.slice(1)).join(" ");
    console.log(ans);
    return ans

}
console.log(capitalizeWords("hello world from javascript"));
// Hello World From Javascript


// 🧩 25. Sort Objects by Property
// const students = [
//   { name: "Durga", marks: 85 },
//   { name: "Kiran", marks: 95 },
//   { name: "Rahul", marks: 75 }
// ];
// students.sort((a, b) => b.marks - a.marks);
// console.log(students);

// 🧩 26. Find Common Elements Between Two Arrays (Efficient)
// function commonElements(arr1,arr2){
//     const set1=new Set(arr1);

//     return arr2.filter((arr)=>set1.has(arr))
// }

// console.log(commonElements([1,2,3,4], [3,4,5,6])); // [3,4]


// 🧩 27. Find Frequency of Each Element in an Array
// function frequency(arr) {
  
//    let ans= arr.reduce((acc,curr)=>{
//         acc[curr]=(acc[curr] || 0)+1
//         return acc
//     },{})
// return ans
// }

// console.log(frequency([1,2,2,3,3,3,4,4]));


// 28. Flatten Object Keys
// function flattenObject(obj, parentKey = '', res = {}) {
//   for (let key in obj) {  
//     const newKey = parentKey ? `${parentKey}.${key}` : key;   
//     if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
//       flattenObject(obj[key], newKey, res);
//     } else {       
//       res[newKey] = obj[key];
//     }
//   }
//   return res;
// }
// console.log(flattenObject({ a: { b: { c: 1 } }, d: 2 }));
// { "a.b.c": 1, "d": 2 }


// 🧩 29. Reverse Each Word in a Sentence

// function reverseEachWord(str) {
//     let words=str.split(" ");
//     console.log(words);
//     let reverseWords=words.map(word=>word.split("").reverse().join("")).join(" ");
//     return reverseWords;

// }

// console.log(reverseEachWord("I love JS"));


// 🧩 30. Find Most Frequent Character

// function mostFrequentChar(str) {
//   const map = {};
//   for (let ch of str) map[ch] = (map[ch] || 0) + 1;
//   console.log(map);
  
//   return Object.keys(map).reduce((a, b) =>{
//     console.log(map[a],map[b]);
//     return map[a] > map[b] ? a : b});
// }
// console.log(mostFrequentChar("javascript")); // a



// 🧩 31. Remove Duplicate Characters
// function removeDuplicateChars(str) {
//  return [...new Set(str)].join("")
// }
// console.log(removeDuplicateChars("programming")); // "progamin"



// 🧩 32. Find All Subarrays That Sum to K
// function subArraySum(nums, k) {
//   let count = 0, sum = 0;
//   const map = new Map([[0, 1]]);
  
//   for (let num of nums) {
//     sum += num;
//     if (map.has(sum - k)) count += map.get(sum - k);
//     map.set(sum, (map.get(sum) || 0) + 1);
  
//   }
//   return count;
// }
// console.log(subArraySum([1, 2, 3], 3)); // 2 [0=>1,1=>1,3=>1]



// 🧩 33. Chunk Array into Smaller Parts
// function chunkArray(arr, size) {
  
//     let newArr=[];
//     for(let i=0;i<arr.length;i+=size){
//         let curr=arr.slice(i,i+size)
//         newArr.push(curr)
//     }
//  return newArr

// }
// console.log(chunkArray([1,2,3,4,5,6,7,8], 3));
// [[1,2,3],[4,5,6],[7,8]]




// 🧩 34. Find Second Largest Element
// function secondLargest(arr) {
//  let first=-Infinity, second=-Infinity;

//  for(let i=0;i<arr.length;i++){
//     if(arr[i]>first){
//         second=first;//20
//         first=arr[i];//45
//     }else if(arr[i]>second && arr[i]!==first){
//         second=arr[i];
//     }   
//  }
// return second;
// }
// console.log(secondLargest([10, 20, 4, 45, 99])); // 45



// 🧩 35. Implement Array.prototype.myMap()
// Array.prototype.myMap = function(callback){
//   const result = [];
//   for(let i=0;i<this.length;i++){
//     result.push(callback(this[i], i, this));
//   }
//   return result;
// };
// console.log([1,2,3].myMap(x=>x*2)); // [2,4,6]


// function groupBy(arr, key) {

//     let ans=arr.reduce((acc,curr)=>{
//         console.log(curr);        
//           let prop=curr[key];
//           if(!acc[prop]){
//             acc[prop]=[];
//           }
//             acc[prop].push(curr);
//             return acc;
//     },{})
//     return ans;
// }

// const students = [
//   { name: "Durga", grade: "A" },
//   { name: "Kiran", grade: "B" },
//   { name: "Ravi", grade: "A" },
// ];

// console.log(groupBy(students, "grade"));
// // { A: [{...}, {...}], B: [{...}] }




// // 🧩 37. Merge Two Sorted Arrays
// function mergeSorted(a, b) {
 
//     let i=0; let res=[]
//      let j=0;
//     while(i<a.length && j<b.length ){
//         if(a[i]<b[j]){
//             res.push(a[i]);//[1,2,3,4]
//             i++;
//         }
//         else{
//             res.push(b[j]);
//             j++
//         }
//     }
//     if(i<a.length){
//         res.push(...a.slice(i))
//     }
//     if(j<b.length){
//         res.push(...b.slice(j))
//     }   
//    console.log(res);
   
//     return res;

// }
// console.log(mergeSorted([1,3,5], [2,4,6,8]));
// // [1,2,3,4,5,6,8]


// // 🧩 38. Implement Debounce Function
// function debounce(fn, delay) {
// let timer;
//     return function(...args){       
//         clearTimeout(timer);
//         timer=setTimeout(()=>{
//             fn.apply(this,args)
//         },delay)    

//     }       


// }


// const handleSearch = debounce(() => console.log("Search triggered"), 500);
// handleSearch(); handleSearch(); handleSearch(); // Runs once after 500ms


// 🧩 39. Implement Throttle Function
// function throttle(fn, delay) {
//     let lastCall = 0;
//     return function (...args){
//         const now = Date.now();
//         if(now -lastCall >=delay){
//             lastCall = now;
//             fn.apply(this,args);
//         }
//     }
// }
// const scrollHandler = throttle(() => console.log("Scrolling..."), 1000);
// scrollHandler(); scrollHandler(); scrollHandler(); // Runs once every 1000ms



// 🧩 40. Remove Duplicates from Array Without Set
// function removeDup(arr) {
//   const res = [];
//   for (let val of arr) if (!res.includes(val)) res.push(val);
//   return res;
// }
// console.log(removeDup([1,2,2,3,3,4])); // [1,2,3,4]



// 🧩 41. Count Vowels in a String
// function countVowels(str) {
//   return str.match(/[aeiou]/gi)?.length || 0;
// let count=0;
// let vowels="aeiouAEIOU"
//    for(let char of str){
//     if(vowels.includes(char)){
//         count++
//     }   
//     }
//     return count; 

// }
// console.log(countVowels("Durga Devi")); // 4
// console.log(countVowels("xyz")); // 0



// 🧩 42. Find Intersection and Difference of Two Arrays
// const a = [1, 2, 3, 4];
// const b = [3, 4, 5];

// const intersection = a.filter(x => b.includes(x));
// const difference = a.filter(x => !b.includes(x));

// console.log(intersection); // [3,4]
// console.log(difference);   // [1,2]



// 🧩 43. Check if Two Strings are Anagrams
// function isAnagram(s1, s2) {
//     // let isAnagram = str =>str.toLowerCase().split("").sort().join("");
//     // return isAnagram(s1) === isAnagram(s2);
 
//     if(s1.length !== s2.length) return false;

//     const count = {};   
//     for (let char of s1) {
//         count[char] = (count[char] || 0) + 1;
//     }   
//     for (let char of s2) {
     
//         if (!count[char]) return false;
//         count[char]--;
        
//     }   
//     return true;
// }
// console.log(isAnagram("listen", "silent")); // true 
// // console.log(isAnagram("hello", "world"));   // false



// 🧩 44. Rotate Array by K Steps
// function rotate(arr, k) {

//     k = k % arr.length;
//     while (k > 0) {
//         let last = arr.pop();
//         arr.unshift(last);
//         k--;
//     }
//     return arr;
// }

// console.log(rotate([1,2,3,4,5], 2))


// 🧩 45. Find Missing Number in a Sequence
// function missingNum(arr) {
// const n=arr.length+1;
// let sum=n*(n+1)/2;

// return sum - arr.reduce((a,b)=>a+b,0);

// }
// console.log(missingNum([1,2,3,5])); // 4


// function missingNumber(nums){
//   let n=nums.length;
//   let sum=n*(n+1)/2;
//   return sum - nums.reduce((a,b)=>a+b,0);
// }
// console.log(missingNumber([3,0,1,8,7,2,6,5,])); // 2


// 🧩 47. Count Occurrence of Each Character
// function countChars(str) {
//   const charCount={};
//   for(let char of str){
//     charCount[char]=(charCount[char] || 0)+1
//   }
//   return charCount;
// }
// console.log(countChars("success"));
// // {s:3, u:1, c:2, e:1}


// 🧩 48. Find First Non-Repeating Character
// function firstUnique(str) {
//   const map = {};

//   for(let char of str){
//     map[char]=(map[char] || 0) + 1;
//   }
//   for(let i=0;i<str.length;i++){
//     if(map[str[i]]===1){
//         return str[i];
//     }
// }
// return -1
// }
// console.log(firstUnique("aabbcde")); // c



// 🧩 49. Convert Snake Case to Camel Case
// function toCamel(str) {
//     let words = str.split("_");
//     let camelCase = words[0];
//     let capitalizedWords = words.slice(1).map(word => word[0].toUpperCase() + word.slice(1));
//     camelCase += capitalizedWords.join("");
//     return camelCase;
// }
// console.log(toCamel("hello_world_from_js")); // helloWorldFromJs


// 🧩 50. Find Product of All Numbers Except Itself
// function productExceptSelf(nums) {
//   const res = [];
//   let prefix=1;
//   for(let i=0;i<nums.length;i++){
//     res[i]=prefix
//     prefix*=nums[i];}
//     let suffix=1;
//     for(let i=nums.length-1;i>=0;i--){
//         res[i]=suffix * res[i];
//         suffix*=nums[i];
//     }
//     return res;
// }

// console.log(productExceptSelf([1,2,3,4])); // [24,12,8,6]





































