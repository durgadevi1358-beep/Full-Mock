// Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.

const { log } = require("console");

// Symbol       Value
// I             1
// V             5
// X             10
// L             50
// C             100
// D             500
// M             1000
// For example, 2 is written as II in Roman numeral, just two ones added together. 12 is written as XII, which is simply X + II. The number 27 is written as XXVII, which is XX + V + II.

// Roman numerals are usually written largest to smallest from left to right. However, the numeral for four is not IIII. Instead, the number four is written as IV. Because the one is before the five we subtract it making four. The same principle applies to the number nine, which is written as IX. There are six instances where subtraction is used:

// I can be placed before V (5) and X (10) to make 4 and 9.
// X can be placed before L (50) and C (100) to make 40 and 90.
// C can be placed before D (500) and M (1000) to make 400 and 900.
// Given a roman numeral, convert it to an integer.

// Input: s = "III"
// Output: 3

// Input: s = "LVIII"
// Output: 58

// Input: s = "MCMXCIV"
// Output: 1994

// function symbolsToNumerals(sym) {
//   const symToVal = {
//     M: 1000,
//     CM: 900,
//     D: 500,
//     CD: 400,
//     C: 100,
//     XC: 90,
//     L: 50,
//     XL: 40,
//     X: 10,
//     IX: 9,
//     V: 5,
//     IV: 4,
//     I: 1,
//   };
//   let num = 0;
//   for (let j = 0; j < sym.length; j++) {
//     let current = symToVal[sym[j]];
//     let next = symToVal[sym[j + 1]];
//     if (next && current < next) {
//       num -= current;
//     } else {
//       num += current;
//     }
//   }
//  return num
// }

// console.log(symbolsToNumerals("MCMXCIV"));

// function numberToRoman(num) {
//   const map = {
//     M: 1000,
//     CM: 900,
//     D: 500,
//     CD: 400,
//     C: 100,
//     XC: 90,
//     L: 50,
//     XL: 40,
//     X: 10,
//     IX: 9,
//     V: 5,
//     IV: 4,
//     I: 1,
//   };

//   let res = "";

//   for (let i in map) {
//     while (num >= map[i]) {
//       num -= map[i];
//       res += i;
//     }
//   }
//   return res;
// }

// console.log(numberToRoman("1999"));

// Reverse a string without using reverse()

// Check if a string is a palindrome

// Find the largest number in an array

// Find the second largest number in an array

// Count vowels in a string

// Check if two strings are anagrams

// Remove duplicate elements from an array

// Find factorial of a number

// Fibonacci series up to n

// Find missing number in array 1..n

//1.// Reverse a string without using reverse()

// function reverseString(str){

//     let newStr="";

//     for(let i=str.length-1;i>=0;i--){
//         newStr+=str[i]
//     }
//     return newStr
// }

// console.log(reverseString("adrgfert"));

//2.// Reverse only vowels in a string

// function reverseVowels(strs) {
//   let  vowels = "aeiouAEIOU";
//   strs = strs.slice().split("");
//   let res = [];

//   for (let i of strs) {
//     if (vowels.includes(i)) {
//       res.push(i);
//     }
//   }
//   let num = 0;
//   res.reverse();

//   for (let i = 0; i < strs.length; i++) {
//     if (vowels.includes(strs[i])) {
//       strs[i] = res[num];
//       num++;
//     }
//   }
//   return strs.join("");
// }

// console.log(reverseVowels("javascript"));

// Check if a string is a palindrome

// function palindromeString(str){

//     str=str.toLowerCase().replace(/[^a-z0-9]/g, "");
//     let check=(str)=>str.trim().split("").reverse().join("")

//         return str==check(str)

// }

// console.log(palindromeString("fdgfgfdgg"));
// console.log(palindromeString("madam"));
// console.log(palindromeString("A man, a plan, a canal: Panama"));

// 👉 Find the first non-repeating character in a string

// Input: "aabbcdde"
// Output: "c"

// Write the code and paste it — I’ll review it 🔥

// function firstNonRepeatingChar(str){

//    let map={}

//    for(let i of str){
//     map[i]=(map[i]||0)+1
//    }

//    for(let i=0;i<str.length;i++){
//     if(map[str[i]]==1){
//         return str[i]
//     }
//    }
// return null
// }

// console.log(firstNonRepeatingChar("aabbcdde"));

// function firstNonRepeatingChar(str) {
//   const map = new Map();

//   for (let ch of str) {
//     map.set(ch, (map.get(ch) || 0) + 1);
//   }

//   for (let ch of str) {
//     if (map.get(ch) === 1) return ch;
//   }

//   return null;
// }
// console.log(firstNonRepeatingChar("aabbcdde"));

// 👉 Move all zeros to the end of the array without changing the order of non-zero elements

// function moveZeroesToEnd(arr){

//     let index=0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]!==0 ){
//             arr[index]=arr[i];
//             index++
//         }

//     }
//     while(index<arr.length){
//         arr[index]=0
//         index++
//     }

// return arr
// }

// console.log(moveZeroesToEnd([1,0,5,4,0,3,8,1,0,0,7,0,8,0,4,0,0,9,5,6,1,4,7]));

// 👉 Find the second largest number in an array (without sorting)

// function secondLargest(num) {
//   let first = -Infinity;
//   let second = -Infinity;

//   for (let i = 0; i < num.length; i++) {
//     let currnt = num[i];
//     if (currnt > first) {
//       second = first;
//       first = currnt;
//     }

//     if (second < currnt && first !== currnt) {
//       second = currnt;
//     }
//   }
//   return second === -Infinity ? null : second;
// }

// console.log(secondLargest([10, 5, 8, 20, 3]));
// console.log(secondLargest([5, 5, 5])); // null();

// console.log(secondLargest([5])); // null();

// console.log(secondLargest([-1, -2]));
// -2

// 👉 Check if two strings are anagrams

// function anagramsString(arr1, arr2) {
//   if (arr1.length !== arr2.length) {
//     return false;
//   }

//   let map = {};

//   for (let i of arr1) {
//     map[i] = (map[i] || 0) + 1;
//   }

//   for (let ch of arr2) {
//     if (!map[ch]) {
//       return false;
//     }

//     map[ch]--;
//   }
//   return true;
// }

// console.log(anagramsString("listen", "silent"));




// 👉 Remove duplicate elements from an array

// function removeduplicateElements(num){

//     return num.filter((n,i,arr)=>i==arr.indexOf(n))

// }

// console.log(removeduplicateElements([1, 2, 2, 3, 4, 4, 5]));

// function removeduplicateElements(arr) {
//   let seen = {};
//   let result = [];

//   for (let num of arr) {
//     if (!seen[num]) {
//       seen[num] = true;
//       result.push(num);
//     }
//   }
//   return result;
// }

// 👉 Count frequency of elements in an array using reduce()


// function frequencyOfElements(arr){
 
//     let map={};

//     for(let i of arr){
//         map[i]=(map[i] || 0)+1
//     }


//     return map
// }

// console.log(frequencyOfElements(["a", "b", "a", "c", "b", "a"]));


// 👉 Find the longest word in a sentence


// function longestWord(str){
//     str=str.replace(/\s+/g," ")
//     console.log(str);
    
// let ans=str.trim("").split(" ").reduce((long,curr)=>long.length<curr.length?curr:long,"")  
//     return ans
// }

// console.log(longestWord("JavaScript is  very powerful language"));


// “longest substring without repeating characters”

// function longestSubstring(str){

//     let seen={};
//     let current="";
//     let longest="";
//     for(let i of str){
//          if(seen[i]){
//             seen={};
//             current="";
//          }
//             seen[i]=true;
//             current+=i;
//             if(current.length>longest.length){
//                 longest=current
//             }
//     }
// return longest

// let word=str.split("");
// let current=[];
// let longest=[];
// for(let char of word){
//     if(current.includes(char)){
//         let idx=current.indexOf(char);
//         current=current.slice(idx+1);
//     }
//     current.push(char);
//     if(current.length>longest.length){
//         longest=[...current]
//     }

// }
// return longest.join("");
// }
// console.log(longestSubstring("aabbcdde"));





// var intToRoman = function(num) {
//     let symbols={
//     M: 1000,
//     CM: 900,
//     D: 500,
//     CD: 400,
//     C: 100,
//     XC: 90,
//     L: 50,
//     XL: 40,
//     X: 10,
//     IX: 9,
//     V: 5,
//     IV: 4,
//     I: 1,
//   };
//   let res=""
//     for(let i in symbols){
//         while(num>=symbols[i]){
//            num-=symbols[i]
//            res+=i
//         }
//     }
//     return res //MMMDCCXLIX
// };

// console.log(intToRoman(3749))




// var letterCombinations = function(digits) {
//     if (!digits.length) return [];

//     const map = {
//         2: "abc", 3: "def", 4: "ghi",
//         5: "jkl", 6: "mno", 7: "pqrs",
//         8: "tuv", 9: "wxyz"
//     };

//     let result = [""];

//     for (let digit of digits) {
//         let temp = [];
//         console.log("digit:",digit)
//         for (let combo of result) {
            
//             for (let ch of map[digit]) {
//                  console.log("ch:",ch);
//                 temp.push(combo + ch);               
//             }
//             console.log("temp:",temp)
//         }
//         result = temp;
//         console.log("result:", result);
        
//     }
//     return result;
// };
// console.log(letterCombinations("23"));


var deleteDuplicates = function(head) {
   let current = head;
    while (current && current.next) {
        if (current.val === current.next.val) {
            current.next = current.next.next;           
        } else {
            current = current.next;
        }
    }
    return head;
};
console.log(deleteDuplicates([1,1,2,3,3]));



