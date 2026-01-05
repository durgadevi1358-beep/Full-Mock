// function modifyString(n) {
//     let ans=[];
//     let char=97
//   for(let i=0;i<n;i++){
//     char = 97 + ((char - 97) % 26);
//     if(i%2==0){
//      ans.unshift(String.fromCharCode(char))
//      char++;
//     }else{
//       ans.push(String.fromCharCode(char))
//       char++;
//     }
//   }
//   return ans.join("")
// }
// console.log( modifyString(8));

// function longestCommonPrefix(arr) {

//   if (arr.length === 0) return "-1";
//   let prefix = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     while (arr[i].indexOf(prefix) !== 0) {
//       prefix = prefix.slice(0, -1);
//       console.log(prefix,"hjgb")
//       if (prefix === "") return "-1";
//     }
//   }
//   return prefix;
// }

// console.log(longestCommonPrefix(["geeks", "geems" ,"geese", "geefs"]))

// function getResultByPath(path, obj) {
//   const keys = path.split("."); // ["data", "results", "status"]
//   let result = obj;
//   for (let key of keys) {
//     if (result && key in result) {
//            console.log( "key",result , key, );
//       result = result[key];
//       console.log("result",result);
//     } else {
//       return undefined; // path not found
//     }
//   }
//   return result;
// }

// const path = "data.results.status";
// const obj = {
//   data: {
//     results: {
//       status: "completed",
//       error: "",
//     },
//   },
// };

// console.log(getResultByPath(path, obj)); // ✅ Output: completed

// function flattenArray(arr) {
//     // Your implementation
//     const result=[];
//     // const res=arr.flat(Infinity);
// for(let i of arr){
//    if(Array.isArray(i)){
//     result.push(...flattenArray(i))
//    }else{
//         result.push(i)
//    }
// }
// return result
// }

//For the purpose of user debugging.
// console.log(flattenArray([1, [2, [3, 4], 5], 6]))

// function flattenArray(arr) {
//   const result = [];

//   for (let item of arr) {
//     if (Array.isArray(item)) {
//       // if it's an array, flatten it recursively
//     console.log(result);

//       result.push(...flattenArray(item));
//     } else {
//       // otherwise, just push the value
//       console.log(item);

//       result.push(item);
//     }
//   }

//   return result;
// }

// // Test
// flattenArray([1, [2, [3, 4], 5], 6]);
// // ✅ Output: [1, 2, 3, 4, 5, 6]

// function flattenArray(arr) {

//   const stack = [...arr];  // copy input array

//   const result = [];

//   while (stack.length > 0) {
//     const current = stack.pop();  // take last element

//     if (Array.isArray(current)) {
//       // If element is an array, push its items back to stack

//       stack.push(...current);
//     } else {
//       // Otherwise, push to result

//       result.push(current);
//     }
//   }

//   // Since we used pop(), the order is reversed → fix it
//   result.reverse();
//   console.log(result);
//   return result;
// }

// // Test
// flattenArray([1, [2, [3, 4], 5], 6]);
// // ✅ Output: [1, 2, 3, 4, 5, 6]

// function decodeSecretCode(s) {
// if(!s || s.length===0 || s.length%2 !==0) return "";

//     let decoded = '';
//     for (let i = 0; i < s.length; i++) {
//         const letter = s[i];
//         const num = parseInt(s[i + 1]);
//         if(letter>="a" && letter<="z"){
//           const charCode=letter.charCodeAt(0)+num;
//           console.log(charCode);
//           const char = String.fromCharCode(charCode );
//           console.log(char);
//           decoded += char;
//           console.log(decoded);
//         }
//     }
// return decoded;
// }
// console.log(decodeSecretCode("a3b2c1d4"));

// function maxSubArray(nums) {
//   // write your code  here
//   if (nums.length === 0) return 0;
//    let currSum = 0;
//    let maxSum=0;
//   for (let i = 0; i < nums.length; i++){
//     currSum += nums[i];//
//     maxSum = Math.max(maxSum, currSum);
//     if (currSum < 0) {
//       currSum = 0;
//      }
//   }
//   return maxSum
// }
// console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// function isPowerOfThree(n) {
//     if (n <= 0) return false;
//     while (n % 3 === 0) {
//         n = n / 3;
//     }
//     return n===1
// }
// console.log(isPowerOfThree(12));

// function findMaxNumber(arr) {
//     // Your implementation
// return Math.max(...arr);

// }
// // //For the purpose of user debugging.
// console.log(findMaxNumber([1, 2, 3, 4, 5]));

// function validatePalindrome(str) {
//     // Your implementation
//     const text = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
//    const reversed=text.split("").reverse().join("");
//    return reversed===text;
// }

// //For the purpose of user debugging.
// console.log(validatePalindrome("race a car"));

// function formLargestNumber(arr) {
//   //write your implementation here

//   const nums = arr.map(num => num.toString());
//   console.log(nums);
//   nums.sort((a, b) => (b + a).localeCompare(a + b))
//   console.log(nums)
//   if (nums[0] === "0") {
//     return "0";
//   }
// return nums.join("")
// }
// const input = [3, 30, 34, 5, 9];
// console.log(formLargestNumber(input))
// module.exports = formLargestNumber;

// function isAnagram(str1, str2) {
//     // Your implementation
//     const format = str => str.toLowerCase().replace(/[^a-z]/g, "").split("").sort().join("");
//     console.log(format(str1));
//    console.log(format(str2));
//     return format(str1) === format(str2)
// }
// //For the purpose of user debugging.
// console.log(isAnagram("listen", "silent"))

// function removeDuplicates(arr) {
//   // your code here
//   return [...new Set(arr)]

// }

// function removeDuplicates(arr) {
//   return arr.filter((item, index) =>{

//     arr.indexOf(item) === index});
// }
// removeDuplicates([1, 2, 2, 3, 4, 4])

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// function shuffle(array) {
//     // Your implementation
//     const result = array.slice();
//     for (let i = result.length - 1; i > 0; i--){
//         const j = Math.floor(Math.random() * (i + 1));
//         [result[i],result[j]]=[result[j],result[i]];
//         console.log(result[i],result[j],"j",j,":",result)
//     }
//     return result;
// }
// //For the purpose of user debugging.
// console.log(shuffle([1, 2, 3, 4, 5]));

// function maxSlidingWindow(nums, k) {
//   // Your code here
//   if (nums.length == 0 || k === 0) {
//   return []
//   }
//   if (nums.length < k) {
//     return []
//   }
//   let max = [];
//   for (let i = 0; i <=nums.length-k; i++){
//     const window = nums.slice(i, i + k);
//     const maxVal = Math.max(...window);
//     max.push(maxVal)
//   }
//   return max
// }
// console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));

// class AutocompleteSystem {
  
//     constructor(){
//        this.root = {}; // root node of Trie
//      }

  // Insert a word into the trie

//   insert(word) {
//     let node = this.root;
//     for (let char of word) {
//       if (!node[char]) node[char] = {}; // create node if missing;
//         node = node[char]; // move to the child node
//     }
//     node.isEnd = true; // mark end of word
//   }
//   // Search for all words starting with a prefix
//   search(prefix) {
//     let node = this.root;
//     // Step 1: traverse down to the end of the prefix
//     for (let char of prefix) {
//       if (!node[char]) return []; // prefix not found
//       node = node[char];
//     }
//     // Step 2: DFS from this node to get all words
//     const results = [];
//     const dfs = (currNode, currWord) => {
//       if (currNode.isEnd) results.push(currWord);
//       for (let key in currNode) {
//         if (key !== "isEnd") dfs(currNode[key], currWord + key);
//       }
//     };
//     dfs(node, prefix);
//     return results;
//   }
// }
// const auto = new AutocompleteSystem();
// auto.insert("apple");
// auto.insert("app");
// auto.insert("apply");
// auto.insert("bat");
// auto.insert("ball");
// console.log(auto.search("ap")); // ✅ ['apple', 'app', 'apply']
// console.log(auto.search("ba")); // ✅ ['bat', 'ball']
// console.log(auto.search("cat")); // ✅ []

// function compressString(str) {
//   //write implementation here
//   if (!str) {
//     return "";
//   }
//   let result = "";
//   let count = 1;
//   for (let i = 1; i <= str.length; i++){
//     if (str[i - 1] === str[i]) {
//       count++;
//     }
//     else {
//       while (count > 9) {
//         result += str[i - 1] + "9";
//         count -= 9;
//       }
//       if (count === 1) {
//         let lastNineChunk = result.endsWith(str[i - 1] + "9");
//         console.log(lastNineChunk);
        
//         if (lastNineChunk) {
//           result += str[i-1]+"1"
//         } else {
//           result += str[i-1]
//         }
//       } else {       
//         result += str[i - 1] + count;
//         console.log(result, );
        
//       }
//       count = 1;
//     }
//   }
//   return result;
// }

// console.log(compressString("aaabbbccccccccccd"));

// module.exports = compressString;

// function customAssign(target, ...sources) {
//   if (target === null || target === undefined) {
//     throw new TypeError("Cannot convert undefined or null to object");
//   }
//   const to = Object(target);
//   for (const source of sources) {
//     if (source !== null && source !== undefined) {
//       for (const key in source) {
//         if (Object.prototype.hasOwnProperty.call(source, key)) {
//           to[key] = source[key];
//         }
//       }
//     }
//   }
//   return to;
// }
// // Example for debugging
// // → { a: 1, b: 2, c: 3 }
// console.log(customAssign({ a: 1 }, { b: 2 }, { c: 3 }));

// function correctMistake(line, charToBeReplaced, what) {
//   //Write your code here

//     const regex = new RegExp(charToBeReplaced, 'g'); // 'g' → global replacement

//   return line.replace(regex, what);
//   }

//   console.log(correctMistake("Hi World world","world","of coding "))

// function averageTemperatures(arr) {
// const newArr=arr;
// const res=[]
// for(let val of newArr){
//    if(val){
//     val.shift()
//      let length=val.length;  
//          let ans=0;
//     for(let i of val){
//         ans +=i
//     }
// let avg=parseInt(ans/length)
//     res.push(avg)
//    }
// }
// return res. join(" ")
// }
// // averageTemperatures([["City1", 10, 20, 30],["City2", 15, 20, 25], ["City3", 10, 10, 10]] )
// console.log(averageTemperatures([["City1", 10, 20, 30],["City2", 15, 20, 25], ["City3", 10, 10, 10]] ));

// function logic(){
//   for (let i = 0; i < inputArr.length; i++) {
//     let data;
//     try {
//       // Try parsing JSON (like ["1","2","3"])
//       data = JSON.parse(inputArr[i]);
//     } catch {
//       // If not valid JSON, keep it as string or number
//       data = inputArr[i];
//     }
//     console.log(isArray(data));
//   }
// }
// function isArray(value) {
//   return Array.isArray(value);
// }
// console.log(logic())

// function findMaxLengthSubarrayWithSum0(arr) {
//   let sumMap=new Map();
//   let maxLength=0;
//   let sum=0;
//  for(let i=0;i<arr.length;i++){
//   sum+=arr[i];
//   console.log(sum);
//   if(sum==0){
//     maxLength=Math.max(maxLength, i+1)
//   }
// if(sumMap.has(sum)){
//   maxLength=Math.max(maxLength, i-sumMap.get(sum))
// }
// else{
//   sumMap.set(sum,i)
// }
//   }
//   return maxLength > 0 ? maxLength : -1;
//  }
//  console.log(findMaxLengthSubarrayWithSum0([-5, 8, -14, 0, 0, 12]))

// function whichDay(date) {
//   // write code here
//   // return the output , do not use console.log here
//  let ans=new Date(date);
// let res=ans.getDay();
// let day;
// switch(res){
//    case 0:
//     day ="seventh";
//     break;
//    case 1:
//     day ="first";
//     break;
//     case 2:
//     day ="second";
//     break;
//     case 3:
//     day ="third";
//     break;
//     case 4:
//     day ="fourth";
//     break;
//     case 5:
//     day ="fivth";
//     break;
//     case 6:
//     day ="sixth";
//     break;
//     default:
//     day ="";

// }

//  return     `Today is the ${day} day of the week`

//  }

// console.log(whichDay("2022/2/2"))

// function climbingStairs(n) {
//   // Write your code here
//   if(n===0){
//     return 0;
//   }
//    if(n===1){
//     return 1;
//   }
//    if(n===2){
//     return 2;
//   }
//   let first=1;
//   let second=2;
// for(let i=3;i<=n;i++){
//   const current=first+second;  //f-1 + s-2 = [3 round]; f- 2 + s-3 = [4 round]; f-3 + s-5   = [5 round] ;
//   console.log(current);         //f-5 + s-8 = [6 round] ; f-8 + s-13 = [7 round] ; f-13 + s-21 = [8 round] ;
//   // f-21 + s-34 = [9 round] ; f-34 + s-55 = [10 round] ;
//   first=second;
//   console.log(second);
//   second=current
// }
// return second;
// }
// // climbingStairs(10)
// console.log(climbingStairs(10))

// function combinationSum(candidates, target) {
//   let result = [];
//   function backtrack(start, current, sum) {
//     if (sum === target) {
//       result.push([...current]); // found a valid combination
//       return;
//     }
//     if (sum > target) return; // stop exploring when sum exceeds target
//     for (let i = start; i < candidates.length; i++){
//       current.push(candidates[i]);         // choose the number
//         console.log(i,current,sum);
//       backtrack(i, current, sum + candidates[i]); // not i+1, because we can reuse same element
//       console.log(current);
//       current.pop();                        // backtrack
//     }
//   }
//   backtrack(0, [], 0);
//   return result;
// }
// // For debugging
// console.log(combinationSum([2, 3, 6, 7], 7));

// function countPairsWithSum(arr, k) {
//   let map = {};
//   let count = 0;
//   for (let num of arr) {
//     let complement = k - num;
//     if (map[complement]) {
//       count += map[complement];
//     }
//     map[num] = (map[num] || 0) + 1;
//     // console.log(map[num])
//   }
//   console.log(map);
//   return count;
// }

// console.log(countPairsWithSum([1 ,5, 7, -1, 5],6))

// function countPairsWithSum(arr, k) {
// arr.sort((a,b)=>a-b);
// let left=0;
// let right=arr.length-1;
// let count=0;

// while(left<right)
// {
//     let sum=arr[left]+arr[right];
//     if(sum===k)
//     {
//         count++;
//         left++;
//         right--;
//     }
//     else if(sum<k){
//         left++;
//     }
//     else{
//         right--;
//     }
// }
// return count //-1,1,5,5,7
// }

// console.log(countPairsWithSum([1 ,5, 7, -1, 5],6))

// Problem:
// Given an array of integers nums and an integer target,
// return the indices of the two numbers that add up to target.

// Example:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]   // because nums[0] + nums[1] = 9

// function addTarget(arr,target){
// let ans=[]

//     for(let i=0;i<arr.length-1;i++){
//         // console.log(arr[i]);
//         for(let j=i+1;j<arr.length;j++ )
//         {
//             console.log(arr[j]);
//           let sum=arr[i] +arr[j];
//           if(sum===target){
//                 ans.push(i,j)
//                     console.log(ans);
//           }
//         }
//     }
// return ans
// }

// console.log(addTarget([2,7,11,15],9));

// function addTarget(arr, target) {
//   let map = new Map();
//   let ans = [];

//   for (let i = 0; i < arr.length; i++) {
//     let complement = target - arr[i];
//     if (map.has(complement)) {
//       ans.push(map.get(complement), i);
//       console.log(ans);
//       break; // optional: stop after finding one pair
//     }
//     map.set(arr[i], i);
//     console.log(map);
//   }

//   return ans;
// }

// console.log(addTarget([2, 7, 11, 15], 9)); // [0,1]

// ⚡ Question 2: Count Pairs with Difference k

// Problem:
// Given an integer array and a number k,
// find how many pairs have difference = k.

// Example:

// Input: arr = [1, 5, 3, 4, 2], k = 2
// Output: 3
// Explanation: Pairs are (1,3), (3,5), (2,4)

// function differenceTarget(arr, target) {
//   let set = new Set(arr);
//   let count = 0;

//   for (let num of arr) {
//     if (set.has(num + target)) count++;
//     if (set.has(num - target)) count++;
//     // To avoid double counting, you can remove num after processing it
//     set.delete(num);
//   }

//   return count;
// }

// console.log(differenceTarget([1, 5, 3, 4, 2], 2)); // Output: 3

// function differenceTarget(arr,target){

//    let count=0;

//    for(let i=0;i<arr.length-1;i++){
//     for(let j=i+1;j<arr.length;j++){
//         let diff=Math.abs(arr[j]-arr[i]);
//         if(diff==target){
//              count++;
//         }
//     }
//    }
//    return count

// }

// console.log(differenceTarget([1, 5, 3, 4, 2],2))

// Input: arr = [1, 1, 1], k = 2
// Output: 2  // subarrays are [1,1] (first two), and [1,1] (last two)
// (Hint: Use prefix sum + hash map)

// function subarrays (arr,target){
// let count=0;
//     for(let i=0;i<arr.length;i++){
//      let sum=0;
//         for(let j=i;j<arr.length;j++){
//             sum+=arr[j]
//         if(sum==target){
//             count++;
//         }
//         }

//     }
//     return count;
// }

// console.log(subarrays([1, 1, 1],2));

// 💎 Question 4: Find all Pairs (a, b) where a + b = c + d

// Problem:
// Given an array, find all distinct pairs (a, b) such that
// a + b = c + d for some other distinct pair (c, d).

// Example:

// Input: arr = [3, 4, 7, 1, 2, 9, 8]
// Output: (3,8) and (4,7) because both = 11

// function findAllPairs(arr) {
//   const map = new Map();
//   const result = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       const sum = arr[i] + arr[j];
// console.log(map);
//       if (!map.has(sum)) {
//         map.set(sum, [[arr[i], arr[j]]]);
//       } else {
//         // Found other pairs with same sum
//         const existingPairs = map.get(sum);
//         // console.log(existingPairs);
//         for (const p of existingPairs) {
//           result.push([p, [arr[i], arr[j]]]);
//         }
//         existingPairs.push([arr[i], arr[j]]);
//       }
//     }
//   }

//   return result;
// }

// console.log(findAllPairs([3, 4, 7, 1, 2, 9, 8]));

// "MCMXCIV"
// function romanToInt(s) {
//   const map = {
//     I: 1, V: 5, X: 10,
//     L: 50, C: 100,
//     D: 500, M: 1000
//   };

//   let total = 0;

//   for (let i = 0; i < s.length; i++) {
//     let curr = map[s[i]];
//     let next = map[s[i + 1]];

//     if (next > curr) {
//       total -= curr;
//     } else {
//       total += curr;
//     }
//   }
//   return total;
// }


// console.log(romanToInt("MCMXCIV"))


// function intToRoman(num) {
//   if (num <= 0 || num > 3999) {
//     return "Out of Roman numeral range";
//   }
//   const symbols = {
//     M: 1000, CM: 900, D: 500, CD: 400,
//     C: 100, XC: 90, L: 50, XL: 40,
//     X: 10, IX: 9, V: 5, IV: 4, I: 1
//   };
//   let result = "";
//   for (let key in symbols) {
//     while (num >= symbols[key]) {
//       result += key;
//       num -= symbols[key];
//     }
//   }
//   return result;
// }

// console.log(intToRoman(458));   // CDLXVIII
// console.log(intToRoman(3999));  // MMMCMXCIX
// console.log(intToRoman(45896)); // Out of Roman numeral range




