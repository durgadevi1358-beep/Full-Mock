// // ✅ Q1. Reverse array without using reverse()
// // function reverseArr(arr) {
// //   let left = 0, right = arr.length - 1;

// //   while (left < right) {
// //     [arr[left], arr[right]] = [arr[right], arr[left]];
// //     left++;
// //     right--;
// //   }

// //   return arr;
// // }

// // console.log(reverseArr([1,2,3,4]));

// // ✅ Q2. Second Largest Number
// // function secondLargest(arr) {
// //   let max = -Infinity, second = -Infinity;

// //   for (let n of arr) {
// //     if (n > max) {
// //       second = max;
// //       max = n;
// //     } else if (n > second && n !== max) {
// //       second = n;
// //     }
// //   }
// //   return second;
// // }

// // console.log(secondLargest([3,7,1,9,5]));  

// // ✅ Q3. Remove duplicates
// // Using Set
// // const unique = [...new Set([1,2,2,3,4,4])];

// // Using filter
// // const arr = [1,2,2,3,4,4];
// // const result = arr.filter((v, i) => arr.indexOf(v) === i);

// // Using reduce
// // const arr = [1,2,2,3];
// // const unique = arr.reduce((acc, v) => {
// //   if (!acc.includes(v)) acc.push(v);
// //   return acc;
// // }, []);

// // ✅ Q4. Merge two sorted arrays
// // function merge(a, b) {
// //   let res = [], i = 0, j = 0;

// //   while (i < a.length && j < b.length) {
// //     if (a[i] < b[j]) res.push(a[i++]);
// //     else res.push(b[j++]);
// //   }
// //   return [...res, ...a.slice(i), ...b.slice(j)];
// // }

// // console.log(merge([1,3,5], [2,4,6]));

// // ✅ Q5. Rotate array by K positions
// function rotate(arr, k) {
//   k = k % arr.length;
//   return [...arr.slice(-k), ...arr.slice(0, arr.length - k)];
// }

// console.log(rotate([1,2,3,4,5], 2));

// // ✅ Q6. Two Sum (pair with sum)
// function twoSum(arr, target) {
//   const map = new Map();

//   for (let i = 0; i < arr.length; i++) {
//     const need = target - arr[i];
//     if (map.has(need)) return [need, arr[i]];
//     map.set(arr[i], i);
//   }
// }

// console.log(twoSum([2,7,11,15], 9));

// // ✅ Q7. Missing number 1..N
// // function missing(arr) {
// //   let n = arr.length + 1;
// //   let sum = (n * (n + 1)) / 2;
// //   let arrSum = arr.reduce((a, b) => a + b, 0);
// //   return sum - arrSum;
// // }

// // console.log(missing([1,2,4,5])); // 3

// // ✅ Q8. First repeating element
// // function firstRepeat(arr) {
// //   const set = new Set();

// //   for (let num of arr) {
// //     if (set.has(num)) return num;
// //     set.add(num);
// //   }
// // }

// // console.log(firstRepeat([1,3,4,3,2]));

// ✅ Q9. Count frequency using Map
// function freq(arr) {
//   const map = new Map();

//   for (let num of arr) {
//     map.set(num, (map.get(num) || 0) + 1);
//   }

//   return map;
// }

// console.log([...freq([1,1,2,3,3,3])]);

// // ✅ Q10. Move zeroes to end
// // function moveZero(arr) {
// //   let pos = 0;

// //   for (let num of arr) {
// //     if (num !== 0) arr[pos++] = num;
// //   }

// //   while (pos < arr.length) arr[pos++] = 0;

// //   return arr;
// // }

// // console.log(moveZero([0,1,0,3,12]));



// Great! Here are Q11–Q20 JavaScript Placement Solutions (Strings).

// ✅ Q11. Reverse a string (3 ways)
// Using for-loop
// function reverse(str) {
//   let res = "";
//   for (let ch of str) res = ch + res;
//   return res;
// }

// console.log(reverse("hello"));

// Using built-in
// "hello".split("").reverse().join("");

// Using reduce
// const result = [..."hello"].reduce((a, c) => c + a, "");

// ✅ Q12. Check palindrome
// function isPalindrome(str) {
//   let left = 0, right = str.length - 1;

//   while (left < right) {
//     if (str[left] !== str[right]) return false;
//     left++;
//     right--;
//   }
//   return true;
// }
// console.log(isPalindrome("racecar"));

// ✅ Q13. Count vowels
// function countVowels(str) {
//   const vowels = "aeiouAEIOU";
//   let count = 0;
//   for (let ch of str) if (vowels.includes(ch)) count++;
//   return count;
// }

// console.log(countVowels("javascript"));

// ✅ Q14. Longest word in a sentence
// function longest(str) {
//   return str.split(" ").reduce((a, c) => (c.length > a.length ? c : a), "");
// }

// console.log(longest("I love javascript programming"));

// ✅ Q15. Remove duplicates in string
// function removeDup(str) {
//   return [...new Set(str)].join("");
// }

// console.log(removeDup("aaabbccddeef"));

// ✅ Q16. Character frequency
// function freq(str) {
//   const map = {};

//   for (let ch of str) {
//     map[ch] = (map[ch] || 0) + 1;
//   }
//   return map;
// }

// console.log(freq("banana"));

// ✅ Q17. First non-repeating character
// function firstNonRepeat(str) {
//   const map = {};

//   for (let ch of str) map[ch] = (map[ch] || 0) + 1;

//   for (let i = 0; i < str.length; i++) {
//     if (map[str[i]] === 1) return str[i];
//   }

//   return null;
// }

// console.log(firstNonRepeat("loveleetcode"));

// ✅ Q18. Reverse words in a sentence
// function reverseWords(str) {
//   return str.split(" ").reverse().join(" ");
// }

// console.log(reverseWords("Hello world from js"));

// ✅ Q19. Check anagram
// function isAnagram(a, b) {
//   if (a.length !== b.length) return false;

//   const count = {};

//   for (let ch of a) count[ch] = (count[ch] || 0) + 1;

//   for (let ch of b) {
//     if (!count[ch]) return false;
//     count[ch]--;
//   }

//   return true;
// }

// console.log(isAnagram("listen", "silent"));

// ✅ Q20. Capitalize first letter of every word
// function capitalize(str) {
//   return str
//     .split(" ")
//     .map((w) => w[0].toUpperCase() + w.slice(1))
//     .join(" ");
// }

// // console.log(capitalize("welcome to javascript"));

// Perfect! Here come the Q21–Q30 JavaScript Placement Questions (Objects + Functions) with full solutions.

// 🔥 Q21. Deep Clone an Object (without JSON problems)
// ❌ JSON.parse(JSON.stringify()) fails for:

// Date

// Functions

// Undefined

// ✅ Correct deep clone:
// function deepClone(obj) {
//   return structuredClone(obj);
// }

// const user = { name: "John", skills: { js: true } };
// const cloned = deepClone(user);

// cloned.skills.js = false;

// console.log(user.skills.js);   // true
// console.log(cloned.skills.js); // false

// 🔥 Q22. Check if two objects are equal (shallow compare)
// function isEqual(obj1, obj2) {
//   let k1 = Object.keys(obj1);
//   let k2 = Object.keys(obj2);

//   if (k1.length !== k2.length) return false; 

//   for (let key of k1) {
//     if (obj1[key] !== obj2[key]) return false;
//   }

//   return true;
// }

// console.log(isEqual({ a: 1, b: 2 }, { a: 1, b: 2 }));

// 🔥 Q23. Flatten a nested object
// function flatten(obj, parent = "", res = {}) {
//   for (let key in obj) {
//     const newKey = parent ? parent + "." + key : key;

//     if (typeof obj[key] === "object") {
//       flatten(obj[key], newKey, res);
//     } else {
//       res[newKey] = obj[key];
//     }
//   }
//   return res;
// }

// console.log(flatten({ a: { b: { c: 10 } }, d: 20 }));

// 🔥 Q24. Convert flat object → nested object
// function unflatten(obj) {
//   const result = {};

//   for (let key in obj) {
//     const parts = key.split(".");
//     let cur = result;

//     parts.forEach((p, idx) => {
//       if (!cur[p]) cur[p] = idx === parts.length - 1 ? obj[key] : {};
//       cur = cur[p];
//     });
//   }

//   return result;
// }

// console.log(unflatten({ "a.b.c": 10, d: 20 }));

// 🔥 Q25. Debounce function
// function debounce(fn, delay) {
//   let timer;

//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn.apply(this, args), delay);
//   };
// }

// const log = debounce((val) => console.log("Typed:", val), 500);

// 🔥 Q26. Throttle function
// function throttle(fn, delay) {
//   let last = 0;

//   return function (...args) {
//     let now = Date.now();

//     if (now - last >= delay) {
//       fn.apply(this, args);
//       last = now;
//     }
//   };
// }

// const scroll = throttle(() => console.log("scrolling"), 1000);

// 🔥 Q27. Curry a function
// function sum(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }

// console.log(sum(1)(2)(3));

// 🔥 Q28. Infinite currying
// function add(a) {
//   return function (b) {
//     if (b === undefined) return a;
//     return add(a + b);
//   };
// }

// console.log(add(5)(3)(10)()); // 18

// 🔥 Q29. Polyfill for Array.map()
// Array.prototype.myMap = function (cb) {
//   let res = [];
//   for (let i = 0; i < this.length; i++) {
//     res.push(cb(this[i], i, this));
//   }
//   return res;
// };

// console.log([1, 2, 3].myMap((x) => x * 2));

// 🔥 Q30. Polyfill for Array.filter()
// Array.prototype.myFilter = function (cb) {
//   let res = [];
//   for (let i = 0; i < this.length; i++) {
//     if (cb(this[i], i, this)) res.push(this[i]);
//   }
//   return res;
// };

// console.log([1, 2, 3, 4].myFilter((x) => x % 2 === 0));



// 🚀 Q31. Find the missing number from 1 to N
// Input

// [1, 2, 4, 5] → Missing: 3

// ✅ Solution (Sum Formula)
// function missingNumber(arr) {
//   const n = arr.length + 1;
//   const total = (n * (n + 1)) / 2;
//   const sum = arr.reduce((a, b) => a + b, 0);
//   return total - sum;
// }

// console.log(missingNumber([1, 2, 4, 5]));

// 🚀 Q32. Find the first repeating character
// function firstRepeatingChar(str) {
//   const seen = new Set();

//   for (let ch of str) {
//     if (seen.has(ch)) return ch;
//     seen.add(ch);
//   }
//   return -1;
// }

// console.log(firstRepeatingChar("ABCA")); // A

// 🚀 Q33. Move all zeros to the end (in-place)
// function moveZeros(arr) {
//   let index = 0;

//   for (let num of arr) {
//     if (num !== 0) arr[index++] = num;
//   }

//   while (index < arr.length) arr[index++] = 0;
//   return arr;
// }

// console.log(moveZeros([0, 1, 0, 3, 12]));

// 🚀 Q34. Find pair with sum = target (Two-pointer)
// function twoSumSorted(arr, target) {
//   let l = 0, r = arr.length - 1;

//   while (l < r) {
//     let sum = arr[l] + arr[r];

//     if (sum === target) return [l, r];
//     else if (sum < target) l++;
//     else r--;
//   }

//   return -1;
// }

// console.log(twoSumSorted([1, 2, 3, 4, 6], 7));

// 🚀 Q35. Maximum sum subarray (Kadane’s Algorithm)
// function maxSubArray(arr) {
//   let max = arr[0];
//   let curr = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     curr = Math.max(arr[i], curr + arr[i]);
//     max = Math.max(max, curr);
//   }

//   return max;
// }

// console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));

// 🚀 Q36. Check if array is sorted
// function isSorted(arr) {
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[i-1]) return false;
//   }
//   return true;
// }

// console.log(isSorted([1, 2, 3, 4]));

// 🚀 Q37. Find all duplicates in array
// function findDuplicates(arr) {
//   const map = new Map();
//   const res = [];

//   for (let n of arr) {
//     map.set(n, (map.get(n) || 0) + 1);
//     if (map.get(n) === 2) res.push(n);
//   }

//   return res;
// }

// console.log(findDuplicates([1,2,3,2,4,3,5]));

// 🚀 Q38. Rotate array by K positions
// function rotate(arr, k) {
//   k = k % arr.length;
//   return [...arr.slice(-k), ...arr.slice(0, -k)];
// }

// console.log(rotate([1,2,3,4,5], 2)); // [4,5,1,2,3]

// // 🚀 Q39. Intersection of two arrays
// function intersection(arr1, arr2) {
//   const set = new Set(arr1);
//   return arr2.filter(x => set.has(x));
// }

// console.log(intersection([1,2,3], [2,3,4]));

// 🚀 Q40. Chunk array into groups
// function chunk(arr, size) {
//   let res = [];
//   for (let i = 0; i < arr.length; i += size) {
//     res.push(arr.slice(i, i + size));
//   }
//   return res;
// }

// console.log(chunk([1,2,3,4,5,6], 2));



// 🚀 Q41. Longest substring without repeating characters (Sliding Window)
// Example

// Input → "abcabcbb"
// Output → 3 ("abc")

// ✅ Solution
// function longestUniqueSubstring(str) {
//   let set = new Set();
//   let left = 0, maxLen = 0;

//   for (let right = 0; right < str.length; right++) {
//     while (set.has(str[right])) {
//       set.delete(str[left]);
//       left++;
//     }
//     set.add(str[right]);
//     maxLen = Math.max(maxLen, right - left + 1);
//   }

//   return maxLen;
// }

// console.log(longestUniqueSubstring("abcabcbb"));

// 🚀 Q42. Flatten an array without using flat()
// function flatten(arr) {
//   const result = [];

//   function helper(a) {
//     for (let item of a) {
//       if (Array.isArray(item)) helper(item);
//       else result.push(item);
//     }
//   }

//   helper(arr);
//   return result;
// }

// console.log(flatten([1, [2, [3, 4], 5], 6]));

// 🚀 Q43. Implement Promise.all
// function myPromiseAll(promises) {
//   return new Promise((resolve, reject) => {
//     let results = [];
//     let completed = 0;

//     promises.forEach((pr, index) => {
//       pr.then(res => {
//         results[index] = res;
//         completed++;

//         if (completed === promises.length) resolve(results);
//       })
//       .catch(reject);
//     });
//   });
// }

// 🚀 Q44. Debounce Function (very asked)
// function debounce(fn, delay) {
//   let timer;

//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn.apply(this, args), delay);
//   };
// }

// const log = debounce(() => console.log("Triggered"), 500);

// 🚀 Q45. Throttle Function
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

// const log = throttle(() => console.log("Throttled"), 1000);

// 🚀 Q46. Group Anagrams
// Example

// Input → ["eat","tea","tan","ate","nat","bat"]

// function groupAnagrams(words) {
//   const map = new Map();

//   for (let w of words) {
//     let key = w.split("").sort().join("");
//     if (!map.has(key)) map.set(key, []);
//     map.get(key).push(w);
//   }

//   return [...map.values()];
// }

// console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));

// 🚀 Q47. Implement deep clone (without JSON.parse)
// function deepClone(obj) {
//   if (obj === null || typeof obj !== "object") return obj;

//   let copy = Array.isArray(obj) ? [] : {};

//   for (let key in obj) {
//     copy[key] = deepClone(obj[key]);
//   }

//   return copy;
// }

// console.log(deepClone({ a: 1, b: { c: 2 } }));

// 🚀 Q48. Check if two strings are anagrams
// function isAnagram(a, b) {
//   if (a.length !== b.length) return false;

//   const count = {};

//   for (let ch of a) count[ch] = (count[ch] || 0) + 1;
//   for (let ch of b) {
//     if (!count[ch]) return false;
//     count[ch]--;
//   }

//   return true;
// }

// console.log(isAnagram("listen", "silent"));

// 🚀 Q49. Majority Element (appears more than n/2 times)
// function majorityElement(arr) {
//   let candidate = null;
//   let count = 0;

//   for (let num of arr) {
//     if (count === 0) candidate = num;
//     count += (num === candidate) ? 1 : -1;
//   }

//   return candidate;
// }

// console.log(majorityElement([2,2,1,1,1,2,2]));

// 🚀 Q50. Implement custom map()
// Array.prototype.myMap = function (callback) {
//   const result = [];

//   for (let i = 0; i < this.length; i++) {
//     result.push(callback(this[i], i, this));
//   }

//   return result;
// };

// console.log([1, 2, 3].myMap(x => x * 2));








