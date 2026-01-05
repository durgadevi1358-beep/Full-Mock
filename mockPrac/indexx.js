// // Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.

// // Input: s = "leetcode"
// // Output: 0

// // Input: s = "loveleetcode"
// // Output: 2

// function nonRepeatString(str) {
//   let map = {};

//   for (let i of str) {
//     map[i] = (map[i] || 0) + 1;
//   }

//   for (let i = 0; i < str.length; i++) {
//     if (map[str[i]] == 1) {
//       return str[i];
//     }
//   }
//   return -1;
// }

// console.log(nonRepeatString("aabb"));
