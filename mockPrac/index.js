
// Given a string, reverse only the vowels (a, e, i, o, u) in it, and leave all other characters in their original positions.
 
// Input:  "javascript"
// Output: "jivascrept"

// function reverseVowelsOrder(str){
//   const vowels = [];
//     const result = str.split("");
//     const vowelSet = "aeiouAEIOU";

//     for (let char of str) {
//         if (vowelSet.includes(char)) {
//             vowels.push(char);
//         }
//     }
//      vowels.reverse();
//     let idx = 0;
//     for (let i = 0; i < result.length; i++) {
//         if (vowelSet.includes(result[i])) {
//             result[i] = vowels[idx++];
//         }
//     }
//     return result.join("");
// }

// console.log(reverseVowelsOrder("javascript"))



// let currentDate=new Date();
// console.log(currentDate,"cuuree");
// currentDate.setDate(currentDate.getDate()+1);
// console.log(currentDate,"currentDate");

// for(let i=11;i>=0;i--){
//     let newDate=new Date(currentDate.getFullYear(),currentDate.getMonth(),currentDate.getDate()-i);
//     console.log(newDate,"newDate");
//     const endDate=new Date(currentDate.getFullYear(),currentDate.getMonth(),currentDate.getDate()-i * 28);
//     console.log(endDate,"endDate");
//     const start=new Date(endDate.getFullYear(),endDate.getMonth(),endDate.getDate()-28);
//     console.log(start, "start");
// }

// //365-35=330  




// ChatGPT said:

// Here you go — 50 JavaScript placement-style mock interview questions (logic + arrays + strings + tricky + output-based).
// These are realistic for MNC / product-based interviews.

// ✅ 50 JavaScript Placement Mock Questions
// ⭐ Category 1: Arrays (15 Questions)

// Reverse an array without using reverse().

// Find the second largest number in an array.

// Remove duplicates from an array (3 ways: Set, filter, reduce).

// Merge two sorted arrays into one sorted array.

// Rotate array by k positions.

// Find the pair with sum = target (two-sum).

// Find missing number from 1…N.

// Find the first repeating element.

// Count frequency of each element using Map.

// Move all zeroes to end keeping the order.

// Flatten nested array: [1,[2,[3]]] → [1,2,3].

// Check if two arrays are equal.

// Find peak element in array.

// Longest sequence of consecutive numbers.

// Print spiral order of matrix.

// ⭐ Category 2: Strings (10 Questions)

// Reverse only vowels (like your example).

// Check if string is anagram of another.

// First non-repeating character index.

// Longest palindrome substring.

// Remove all duplicates characters.

// Capitalize first letter of each word.

// Count vowels, consonants, digits.

// Convert "aabbcc" → "a2b2c2" (frequency encoding).

// Check if sentence contains all alphabets (pangram).

// Implement your own trim().

// ⭐ Category 3: Output-Based (10 Questions)

// What is the output?

// console.log([1,2,3] == [1,2,3]);


// What happens?

// let a = {x:1};
// let b = a;
// b.x = 10;
// console.log(a.x);

// console.log(typeof null);

// console.log("5" - 2);
// console.log("5" + 2);

// console.log([1] + [2] + [3]);

// console.log(..."abc");

// console.log({} == {});

// let x;
// console.log(x ?? 20);

// console.log(5 < 6 < 1);

// console.log([1,2,3].map(parseInt));

// ⭐ Category 4: Functions & Scope (10 Questions)

// Implement debounce.

// Implement throttle.

// Create a function that executes once.

// What is closure? Make an example.

// var, let, const hoisting difference.

// Why does this happen?

// for (var i=1; i<=3; i++){
//     setTimeout(()=>console.log(i), 100);
// }


// (And how to fix.)

// Implement your own bind().

// Explain IIFE with example.

// Implement function currying.

// Explain event loop, microtasks, macrotasks.

// ⭐ Category 5: Logic / Date / Misc (5 Questions)

// Format date as "YYYY-MM-DD".

// Get last 12 months dates (your loop question).

// Find next closest date from an array of dates.

// Write your own Promise.all.

// Explain deep copy vs shallow copy.

// ✔ If you want, I can give:
// ✅ Solutions of all 50
// ✅ Output explanation for tricky ones
// ✅ Coding tests with timer
// ✅ Mock interview round using these questions

// Just tell me “I want the solutions”, or “start mock test”.


// 30 JavaScript Mock Placement Questions (LeetCode-style)

// (Let me know if you want solutions for all.)

// ⭐ Array & String (Easy–Medium)
// 1. Move All Zeros to End (In-place)

// Given an array, move all zeros to end while keeping order of non-zero elements.

// 2. Remove Duplicates but Keep First Occurrence

// Input: [1,2,2,3,4,3] → Output: [1,2,3,4]

// 3. Find Missing Number 0 to n

// Input: [3,0,1] → Output: 2

// 4. Sort Array by Frequency

// Input → [1,1,2,2,2,3]
// Output → [3,1,1,2,2,2] (ascending freq, descending value)

// 5. Longest Palindromic Substring

// Return largest palindrome inside string.

// 6. Group Words by Anagrams

// Input: ["eat","tea","tan","ate","nat","bat"]

// 7. Find All Pairs That Sum to K

// Return list of unique index pairs.

// 8. Rotate Array by K (Reverse Method)

// Right rotation no extra space.

// 9. Count Vowels in a String

// Return total number of vowels.

// 10. Check If Two Strings are Almost Equal

// At most one swap inside string A must make it equal to B.

// ⭐ HashMap / Set (Medium)
// 11. First Element to Appear K Times

// Input: [1,2,2,3,1,4] and K=2
// Output → 2

// 12. Longest Consecutive Sequence

// Input: [100,4,200,1,3,2]
// Output: 4

// 13. Top K Frequent Elements

// Input: [1,1,1,2,2,3], k=2
// Output → [1,2]

// 14. Unique Email Normalizer

// Normalize email addresses and count unique.

// 15. Two Arrays Intersection with Counts

// Like LeetCode 350.

// ⭐ Stack / Queue (Medium)
// *16. Valid Parentheses with , treated as any

// Mini version of valid-parenthesis II.

// 17. Remove Adjacent Duplicates K Times

// Input: "abcd", k=2 → "abcd"
// Input: "deeedbbcccbdaa", k=3" → "aa"

// 18. Min Stack

// Push, pop, top, getMin in O(1).

// 19. Simplify Unix Path

// Input: "/a/./b/../../c/" → "/c"

// 20. Decode Encoded String

// Input: "3[a2[c]]" → "accaccacc"

// ⭐ Sliding Window (Medium)
// 21. Longest Substring Without Repeating Characters

// Input: "abcabcbb" → 3.

// 22. Longest Subarray With Sum ≤ K

// Return length.

// 23. Max Vowels in Any Substring of Size K

// Classic sliding-window.

// 24. Count Anagram Occurrences in String

// Count windows of size p.length that are anagrams.

// ⭐ Math / Logic
// 25. Check If a Number is Happy

// Iterate sum of squares of digits.

// 26. Add Binary Strings

// "1010" + "1011" → "10101"

// 27. Excel Column Title → Number

// Example: "AB" → 28.

// 28. Isomorphic Strings

// Mapping both ways.

// ⭐ Advanced / DP / Greedy
// 29. Climbing Stairs with Variable Steps

// Steps allowed: [1,3,5]
// Count ways to reach N.

// 30. Task Scheduler

// Input: tasks = ["A","A","A","B","B","B"], n=2
// Output: 8
// (Need cool-down intervals)

// 👉 Reply with:
// “Yes, give all solutions”

// and I’ll send all 30 JavaScript solutions, each fully explained + optimized (time/space complexity).

// You said:
// “Give step-by-step explanation”
// ChatGPT said:

// Great — I’ll give step-by-step explanations (approach → algorithm steps → JavaScript solution → complexity) for all 30 problems you listed. I’ll keep each one compact but clear so you can study, implement, and explain in interviews.

// Format for each problem:

// Idea / intuition — what to do and why

// Step-by-step algorithm — numbered steps you’d say in an interview

// JS solution — concise working code

// Complexity — time & space

// 1) Move all zeros to the end (in-place)

// Idea: Keep a write pointer for non-zero elements, overwrite array, fill remaining with zeros.

// Steps

// Set pos = 0.

// Iterate array: when value ≠ 0 write it at arr[pos++].

// After loop fill arr[pos..end] with 0.

// function moveZeros(nums){
//   let pos = 0;
//   for(let i=0;i<nums.length;i++){
//     if(nums[i] !== 0) nums[pos++] = nums[i];
//   }
//   while(pos < nums.length) nums[pos++] = 0;
//   return nums;
// }


// Complexity: O(n) time, O(1) extra space.

// 2) Remove duplicates but keep first occurrence

// Idea: Use a Set to track seen elements and push only first occurrences.

// Steps

// Create seen = new Set(), res = [].

// For each element x: if not in seen, add to res and mark seen.

// function keepFirst(arr){
//   const seen = new Set();
//   const res = [];
//   for(const x of arr){
//     if(!seen.has(x)){ seen.add(x); res.push(x); }
//   }
//   return res;
// }

// Complexity: O(n) time, O(n) space.

// 3) Find missing number 0..n

// Idea: Use XOR or sum formula. I'll use XOR (safe from overflow).

// Steps

// XOR all expected numbers 0..n.

// XOR all array elements.

// XOR of those two results is missing number.

// function missingNumber(nums){
//   const n = nums.length;
//   let x = 0;
//   for(let i=0;i<=n;i++) x ^= i;
//   for(const v of nums) x ^= v;
//   return x;
// }


// Complexity: O(n) time, O(1) space.

// 4) Sort array by frequency (ascending freq, if same desc value)

// Idea: Count frequencies then sort with custom comparator.

// Steps

// Build count map.

// Convert unique values into array and sort by (freq asc, value desc).

// Expand result based on frequencies.

// function freqSort(arr){
//   const map = new Map();
//   for(const x of arr) map.set(x, (map.get(x)||0)+1);
//   const uniques = [...new Set(arr)];
//   uniques.sort((a,b) => {
//     if(map.get(a) !== map.get(b)) return map.get(a) - map.get(b);
//     return b - a; // value desc
//   });
//   const res = [];
//   for(const v of uniques) for(let i=0;i<map.get(v);i++) res.push(v);
//   return res;
// }

// Complexity: O(n log n) due to sorting, O(n) space.

// 5) Longest palindromic substring

// Idea: Expand around centers for each char and between chars.

// Steps

// For each index i, expand odd (i,i) and even (i,i+1) centers.

// Track max length and substring bounds.

// Return substring.

// function longestPalindrome(s){
//   if(!s) return "";
//   let start=0,end=0;
//   function expand(l,r){
//     while(l>=0 && r<s.length && s[l]===s[r]){ l--; r++; }
//     return [l+1, r-1];
//   }
//   for(let i=0;i<s.length;i++){
//     let [l1,r1]=expand(i,i);
//     let [l2,r2]=expand(i,i+1);
//     if(r1-l1 > end-start){ start=l1; end=r1; }
//     if(r2-l2 > end-start){ start=l2; end=r2; }
//   }
//   return s.slice(start, end+1);
// }


// Complexity: O(n²) time, O(1) space.

// 6) Group words by anagrams

// Idea: Sort each word to get canonical key; group by key.

// Steps

// For each word compute key = word.split('').sort().join('').

// Use map from key→array; push word.

// Return map values array.

// function groupAnagrams(words){
//   const map = new Map();
//   for(const w of words){
//     const key = w.split('').sort().join('');
//     if(!map.has(key)) map.set(key,[]);
//     map.get(key).push(w);
//   }
//   return [...map.values()];
// }


// Complexity: O(n * k log k) where k = avg word length; space O(nk).

// 7) Find all pairs that sum to K (unique index pairs)

// Idea: Use map to lookup complement; ensure unique pairs if values repeat by using indices.

// Steps

// Map value→index (or multimap).

// Walk array; for each value check if complement exists and indices distinct.

// Use set to avoid duplicate pairs (store sorted pair as string).

// function pairsWithSum(nums, target){
//   const map = new Map();
//   for(let i=0;i<nums.length;i++){
//     map.set(nums[i], (map.get(nums[i])||[]).concat(i));
//   }
//   const seen = new Set();
//   const res = [];
//   for(let i=0;i<nums.length;i++){
//     const need = target - nums[i];
//     if(map.has(need)){
//       for(const j of map.get(need)){
//         if(j>i){
//           const key = `${i},${j}`;
//           if(!seen.has(key)){ seen.add(key); res.push([i,j]); }
//         }
//       }
//     }
//   }
//   return res;
// }


// Complexity: O(n + pairs) time, O(n) space.

// 8) Rotate array by K (reverse method) in-place

// Idea: Reverse entire array, reverse first k, reverse remaining.

// Steps

// Normalize k = k % n.

// Reverse whole array.

// Reverse first k elements.

// Reverse rest.

// function reverse(arr,l,r){ while(l<r){ [arr[l],arr[r]]=[arr[r],arr[l]]; l++; r--; } }
// function rotate(arr,k){
//   const n = arr.length; k %= n;
//   reverse(arr,0,n-1);
//   reverse(arr,0,k-1);
//   reverse(arr,k,n-1);
//   return arr;
// }


// Complexity: O(n) time, O(1) space.

// 9) Count vowels in a string

// Idea: Scan and test membership in vowel set.

// Steps

// Define vowel set 'aeiouAEIOU'.

// Iterate characters, increment count if in set.

// function countVowels(s){
//   const vowels = new Set('aeiouAEIOU'.split(''));
//   let count=0;
//   for(const ch of s) if(vowels.has(ch)) count++;
//   return count;
// }


// Complexity: O(n) time, O(1) space.

// 10) Check if two strings are almost equal (one swap)

// Idea: If already equal true. Else collect positions where characters differ; if exactly 2 and swapping those makes equal → true.

// Steps

// If lengths differ → false.

// Iterate collect indices where a[i]≠b[i].

// If diffs length 0 → true; if 2 and a[i1]==b[i2] and a[i2]==b[i1] → true.

// function almostEqual(a,b){
//   if(a.length!==b.length) return false;
//   const diffs = [];
//   for(let i=0;i<a.length;i++) if(a[i]!==b[i]) diffs.push(i);
//   if(diffs.length===0) return true;
//   if(diffs.length===2){
//     const [i,j]=diffs;
//     return a[i]===b[j] && a[j]===b[i];
//   }
//   return false;
// }


// Complexity: O(n) time, O(1) extra.

// 11) First element to appear K times

// Idea: Count occurrences while scanning and return first element whose count reaches K.

// Steps

// Map counts.

// Iterate array: increment count; if equals K return element.

// function firstKTimes(arr,k){
//   const c = new Map();
//   for(const x of arr){
//     c.set(x, (c.get(x)||0)+1);
//     if(c.get(x)===k) return x;
//   }
//   return -1;
// }


// Complexity: O(n) time, O(n) space.

// 12) Longest consecutive sequence

// Idea: Use a set and for each number that is start of a sequence (no left neighbor) count forward.

// Steps

// Put elements into set.

// For each num if num-1 not in set then expand num+1,num+2... counting length.

// Track max.

// function longestConsecutive(nums){
//   const s = new Set(nums);
//   let best = 0;
//   for(const n of s){
//     if(!s.has(n-1)){
//       let cur = n, len = 1;
//       while(s.has(cur+1)){ cur++; len++; }
//       best = Math.max(best, len);
//     }
//   }
//   return best;
// }


// Complexity: O(n) average, O(n) space.

// 13) Top K frequent elements

// Idea: Count frequencies then use bucket sort or min-heap. Bucket approach easy: bucket by freq.

// Steps

// Map value→freq.

// Create array of buckets sized n+1; push values into buckets[freq].

// Collect top k from highest freq down.

// function topKFrequent(nums,k){
//   const map = new Map();
//   for(const x of nums) map.set(x,(map.get(x)||0)+1);
//   const n = nums.length;
//   const buckets = Array.from({length:n+1}, ()=>[]);
//   for(const [num,f] of map) buckets[f].push(num);
//   const res = [];
//   for(let i=n;i>=0 && res.length<k;i--) for(const v of buckets[i]) { res.push(v); if(res.length===k) break; }
//   return res;
// }


// Complexity: O(n) time average, O(n) space.

// 14) Unique email normalizer

// Idea: For each email, split local@domain; in local part ignore dots and ignore substring after '+'; then form normalized email.

// Steps

// For each email do local,domain = split('@').

// local = local.split('+')[0].replace(/\./g,'').

// Recombine and put in set.

// Count set size.

// function uniqueEmails(emails){
//   const set = new Set();
//   for(const e of emails){
//     const [local,domain] = e.split('@');
//     const norm = local.split('+')[0].replace(/\./g,'') + '@' + domain;
//     set.add(norm);
//   }
//   return set.size;
// }


// Complexity: O(n * L) time, O(n) space.

// 15) Two arrays intersection with counts (like 350)

// Idea: Count smaller array, iterate larger subtracting counts, push matches.

// Steps

// Count elements of nums1 in map.

// For each x in nums2 if count>0 push x and decrement.

// function intersect(nums1, nums2){
//   if(nums1.length > nums2.length) return intersect(nums2, nums1);
//   const map = new Map();
//   for(const x of nums1) map.set(x,(map.get(x)||0)+1);
//   const res = [];
//   for(const x of nums2){
//     if(map.get(x)>0){ res.push(x); map.set(x,map.get(x)-1); }
//   }
//   return res;
// }


// Complexity: O(n+m) time, O(min(n,m)) space.

// 16) Valid parentheses with * treated as any (mini)

// Idea: Track possible ranges of open counts using greedy: minOpen and maxOpen.

// Steps

// min=0,max=0.

// For each char:

// if '(': min++, max++

// if ')': min--, max--

// if '*': min--, max++

// clamp min ≥ 0 and if max<0 return false.

// After loop if min==0 return true.

// function checkValidString(s){
//   let min=0, max=0;
//   for(const ch of s){
//     if(ch==='('){min++; max++;}
//     else if(ch===')'){min--; max--;}
//     else {min--; max++;}
//     if(max<0) return false;
//     if(min<0) min=0;
//   }
//   return min===0;
// }


// Complexity: O(n) time, O(1) space.

// 17) Remove adjacent duplicates K times (string)

// Idea: Use stack of [char, count]; when count reaches k pop it.

// Steps

// Stack [].

// For each char c:

// if top char same increment count else push [c,1].

// if top count==k pop.

// Reconstruct string from stack.

// function removeDuplicates(s,k){
//   const stack = [];
//   for(const c of s){
//     if(stack.length && stack[stack.length-1][0]===c) stack[stack.length-1][1]++;
//     else stack.push([c,1]);
//     if(stack[stack.length-1][1]===k) stack.pop();
//   }
//   return stack.map(([c,n])=>c.repeat(n)).join('');
// }


// Complexity: O(n) time, O(n) space.

// 18) MinStack (O(1) getMin)

// Idea: Maintain stack of values and stack of current mins or push pair (val, currentMin).

// Steps

// Use stack = [].

// On push: compute min = stack.empty ? val : Math.min(val, stack[stack.length-1][1]), push [val,min].

// pop/pop pair, top returns first, getMin returns second.

// class MinStack {
//   constructor(){ this.st = []; }
//   push(x){ this.st.push([x, this.st.length?Math.min(x,this.st[this.st.length-1][1]):x]); }
//   pop(){ this.st.pop(); }
//   top(){ return this.st[this.st.length-1][0]; }
//   getMin(){ return this.st[this.st.length-1][1]; }
// }


// Complexity: O(1) per op, O(n) space.

// 19) Simplify Unix path

// Idea: Split by '/', process tokens: skip '.' and '' tokens, on '..' pop stack, else push.

// Steps

// Split parts = path.split('/').

// For each token: if empty or '.' skip; if '..' pop if stack not empty; else push token.

// Return '/' + stack.join('/')

// function simplifyPath(path){
//   const parts = path.split('/');
//   const stack = [];
//   for(const p of parts){
//     if(!p || p==='.') continue;
//     if(p==='..'){ if(stack.length) stack.pop(); }
//     else stack.push(p);
//   }
//   return '/' + stack.join('/');
// }


// Complexity: O(n) time, O(n) space.

// 20) Decode encoded string like "3[a2[c]]"

// Idea: Use stack for counts and stack for string; when encountering ']' pop last string and count.

// Steps

// Use countStack and strStack, curNum=0, curStr=''.

// For char:

// if digit accumulate curNum.

// if '[' push curStr & curNum, reset both.

// if ']' pop num and prevStr, set curStr = prevStr + curStr.repeat(num).

// else append char to curStr.

// Return curStr.

// function decodeString(s){
//   const numStack = [], strStack = [];
//   let curNum = 0, curStr = '';
//   for(const ch of s){
//     if(/\d/.test(ch)) curNum = curNum*10 + (+ch);
//     else if(ch === '['){
//       numStack.push(curNum); strStack.push(curStr);
//       curNum = 0; curStr = '';
//     } else if(ch === ']'){
//       const k = numStack.pop(); const prev = strStack.pop();
//       curStr = prev + curStr.repeat(k);
//     } else curStr += ch;
//   }
//   return curStr;
// }


// Complexity: O(n * maxRepeat) in worst-case due to repeats, typical O(n).

// 21) Longest substring without repeating characters

// Idea: Sliding window with map to jump left pointer when duplicate encountered.

// Steps

// Use map of char→lastIndex and left=0.

// For each right index i:

// if s[i] seen and lastIndex ≥ left, set left = lastIndex +1.

// update lastIndex of s[i] = i.

// update maxLen.

// function lengthOfLongestSubstring(s){
//   const last = new Map();
//   let left=0, max=0;
//   for(let i=0;i<s.length;i++){
//     if(last.has(s[i]) && last.get(s[i])>=left) left = last.get(s[i]) + 1;
//     last.set(s[i], i);
//     max = Math.max(max, i-left+1);
//   }
//   return max;
// }


// Complexity: O(n) time, O(min(n, charset)) space.

// 22) Longest subarray with sum ≤ K (positive numbers)

// Idea: Use sliding window since elements positive: expand right and shrink left when sum > K.

// Steps

// left=0, sum=0, best=0.

// For right from 0..n-1: add arr[right]; while sum>k subtract arr[left++].

// Update best = max(best, right-left+1).

// function longestSubarrayAtMostK(nums,k){
//   let left=0,sum=0,best=0;
//   for(let r=0;r<nums.length;r++){
//     sum += nums[r];
//     while(sum>k && left<=r) sum -= nums[left++];
//     best = Math.max(best, r-left+1);
//   }
//   return best;
// }


// Complexity: O(n) time, O(1) space.

// 23) Max vowels in any substring of size K

// Idea: Fixed-size sliding window counting vowels.

// Steps

// Count vowels in first window of size k.

// Slide window: subtract leaving char, add entering char update max.

// function maxVowels(s,k){
//   const isV = ch => "aeiou".includes(ch.toLowerCase());
//   let count=0;
//   for(let i=0;i<k && i<s.length;i++) if(isV(s[i])) count++;
//   let max=count;
//   for(let i=k;i<s.length;i++){
//     if(isV(s[i-k])) count--;
//     if(isV(s[i])) count++;
//     max = Math.max(max,count);
//   }
//   return max;
// }


// Complexity: O(n) time, O(1) space.

// 24) Count anagram occurrences (find all start indices)

// Idea: Sliding window with frequency comparison. Use fixed-size window and maintain counts.

// Steps

// Build freq map for pattern p.

// Maintain window counts for s; initialize first window.

// Slide window updating counts and when match occurs push start index.

// function findAnagrams(s,p){
//   const res=[];
//   if(p.length > s.length) return res;
//   const cnt = Array(26).fill(0);
//   for(const ch of p) cnt[ch.charCodeAt(0)-97]++;
//   let window = Array(26).fill(0);
//   for(let i=0;i<s.length;i++){
//     window[s.charCodeAt(i)-97]++;
//     if(i >= p.length) window[s.charCodeAt(i-p.length)-97]--;
//     if(i >= p.length-1 && window.every((v,idx)=>v===cnt[idx])) res.push(i-p.length+1);
//   }
//   return res;
// }


// Complexity: O(n * alphabet) naive; optimize by tracking matches to O(n).

// 25) Check if number is Happy

// Idea: Use Floyd cycle detection on sum-of-squares transformation.

// Steps

// Define next(n) = sum of squares digits.

// Use slow=next(n), fast=next(next(n)) until slow==fast.

// If equals 1 return true else false.

// function isHappy(n){
//   const next = x => {
//     let s=0;
//     while(x){ let d=x%10; s+=d*d; x=Math.floor(x/10); }
//     return s;
//   };
//   let slow = next(n), fast = next(next(n));
//   while(slow !== fast){
//     slow = next(slow);
//     fast = next(next(fast));
//   }
//   return slow === 1;
// }


// Complexity: bounded iterations, space O(1).

// 26) Add binary strings

// Idea: Simulate addition from right to left with carry.

// Steps

// Two pointers i,j start at ends, carry=0, res array.

// While i>=0 or j>=0 or carry>0: sum = carry + bit(i) + bit(j); push sum%2; carry = Math.floor(sum/2).

// Reverse and join.

// function addBinary(a,b){
//   let i=a.length-1,j=b.length-1,carry=0, res=[];
//   while(i>=0||j>=0||carry){
//     const x = (i>=0?+a[i]:0) + (j>=0?+b[j]:0) + carry;
//     res.push(x%2);
//     carry = Math.floor(x/2);
//     i--; j--;
//   }
//   return res.reverse().join('');
// }


// Complexity: O(max(n,m)) time, O(max(n,m)) space.

// 27) Excel column title → number

// Idea: Convert base-26 letters to number (A=1..Z=26).

// Steps

// For each char c: result = result*26 + (c.charCodeAt(0)-64).

// function titleToNumber(s){
//   let res=0;
//   for(const ch of s) res = res*26 + (ch.charCodeAt(0)-64);
//   return res;
// }


// Complexity: O(n) time.

// 28) Isomorphic strings

// Idea: Maintain two maps to ensure bijection from s→t and t→s.

// Steps

// If lengths differ return false.

// For index i: if mapping exists ensure equality; else set both maps.

// Return true.

// function isIsomorphic(s,t){
//   if(s.length!==t.length) return false;
//   const m1 = new Map(), m2 = new Map();
//   for(let i=0;i<s.length;i++){
//     const a=s[i], b=t[i];
//     if(m1.has(a) && m1.get(a)!==b) return false;
//     if(m2.has(b) && m2.get(b)!==a) return false;
//     m1.set(a,b); m2.set(b,a);
//   }
//   return true;
// }


// Complexity: O(n) time, O(1) space (charset bound).

// 29) Climbing stairs with variable steps [1,3,5]

// Idea: Classic DP count ways: dp[0]=1, dp[i]=sum(dp[i-step]) for allowed steps.

// Steps

// Initialize dp array length n+1 with dp[0]=1.

// For i from 1..n compute dp[i] = sum(dp[i-s] for s in steps if i-s>=0).

// Return dp[n].

// function waysToClimb(n, steps=[1,3,5]){
//   const dp = Array(n+1).fill(0);
//   dp[0]=1;
//   for(let i=1;i<=n;i++){
//     for(const s of steps) if(i-s>=0) dp[i]+=dp[i-s];
//   }
//   return dp[n];
// }


// Complexity: O(n * |steps|) time, O(n) space.

// 30) Task scheduler (least intervals)

// Idea: Greedy: count frequencies, let maxFreq = highest count, maxCount = number of tasks with that frequency. Formula: max((maxFreq-1)*(n+1)+maxCount, tasks.length).

// Steps

// Count freq of tasks.

// Get maxFreq, count how many have maxFreq (maxCount).

// Compute partitions = (maxFreq-1), slots = partitions*(n+1) + maxCount.

// Answer = max(slots, tasks.length).

// function leastInterval(tasks, n){
//   const map = new Map();
//   for(const t of tasks) map.set(t,(map.get(t)||0)+1);
//   const freqs = [...map.values()];
//   freqs.sort((a,b)=>b-a);
//   const maxFreq = freqs[0];
//   const maxCount = freqs.filter(x=>x===maxFreq).length;
//   const slots = (maxFreq-1)*(n+1) + maxCount;
//   return Math.max(slots, tasks.length);
// }


// Complexity: O(m + k log k) where k = number distinct tasks; space O(k).

// That completes step-by-step explanations + solutions for the 30 LeetCode-style JS problems you asked.

// If you want next:

// I can explain any one problem in more depth (walk through an example step-by-step).

// Or produce executable test cases for each solution.

// Or give a mock interview: I ask questions, you code/answer, I evaluate.

// Which would you like next?

// ChatGPT can make mistak



