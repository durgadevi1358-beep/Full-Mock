// 1.  Two Sum (medium version)// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// Approach: Use a hash map (Map or object) to record seen values → O(n) time, O(n) space.

function twoSum(nums, target) {

// while(nums.length){
//     let first = nums.shift();
//     for(let i=0;i<nums.length;i++){
//         if(first + nums[i] === target){
//             return [first,nums[i]];
//         }
//     }
// }

//     for(let i=0;i<nums.length;i++){
//   let j=0;
//         while(j<nums.length){

//             if(i!==j && nums[i] + nums[j] === target){
//                 return [i,j];
//             }
//             j++;
//         }
//     }

// let map =new Map();

// for(let i=0;i<nums.length;i++){
//     let complement = target - nums[i];
//     if(!map.has(complement)){
//         map.set(nums[i],i);
//     }else{
//         return [map.get(complement),i];
//     }

// }

let left =0;
let right=nums.length -1;

while(left<right){

let sum=nums[left] + nums[right];
if(sum==target){
    return [left,right];

}
else if(sum<target){
    left++;
}else{
    right--;

}
return [];
}

}
console.log(twoSum([2,7,9,8,4],6));

// 2. Longest Substring Without Repeating Characters
// Given a string s, find the length of the longest substring without repeating characters.
// Approach: Sliding window + hash map of character → O(n) time.

// function lengthOfLongestSubstring(s) {
//   let left = 0;
//   let maxLen = 0;
//   let seen = new Map(); // stores character -> latest index

//   for (let right = 0; right < s.length; right++) {
//     const currentChar = s[right];

//     // If char already seen, move the left pointer
//     if (seen.has(currentChar) && seen.get(currentChar) >= left) {
//       left = seen.get(currentChar) + 1;
//     }

//     // Update last seen index
//     seen.set(currentChar, right);

//     // Update max length
//     maxLen = Math.max(maxLen, right - left + 1);
//   }

//   return maxLen;
// }

// console.log(lengthOfLongestSubstring("abcabcbb")); // 3
// console.log(lengthOfLongestSubstring("bbbbb"));    // 1
// console.log(lengthOfLongestSubstring("pwwkew"));   // 3
// console.log(lengthOfLongestSubstring(""));         // 0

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



// Product of Array Except Self
// Given array nums, return output array where output[i] = product of all nums except nums[i].
// Approach: Two-pass (left product & right product) without division → O(n) time, O(n) space.


function productExceptSelf(nums) {


    
}


