// function reverseVowelsOrder(str){

const { log } = require("console");

//     let vowel="aeiouAEIOU"
// let vowels=[];
// let arr=str.split("")
    
// for(let i of arr){
//     if(vowel.includes(i)){
//         vowels.push(i)
//     }
// }
// vowels.reverse();
// console.log(vowels);

// let idx=0;
//     for(let i=0;i<arr.length;i++){
//          if(vowel.includes(arr[i])){
//             arr[i] = vowels[idx];
//             idx++
//          }
//     }
// return arr.join("")
// }
// console.log(reverseVowelsOrder("javascript"));


// 1.Reverse an array without using reverse().

// function reversearr(arr){
//     let left=0; let right=arr.length-1;
//          arr= arr.split("")
//   while(left<right){
//     [arr[left],arr[right]] =[arr[right],arr[left]];
//     left++;
//     right--
//   }
// return arr.join("")
// }
// console.log(reversearr("javascript"));

//  Q2. Second Largest Number

// function secondLargestNumber(arr){

//     let max = -Infinity; let min = -Infinity;

//     for(let i=0;i<arr.length;i++){
          
//           if(max<arr[i]){
//             min=max;
//            max= arr[i]
//           }
//           else if(max !==arr[i] && arr[i]>min){
//             min=arr[i]
//           }
//     }
//     return min
    
// }

// console.log(secondLargestNumber([3,7,1,9,5,11,48,79,52,78,75,54]));


// 3.Remove duplicates from an array (3 ways: Set, filter, reduce).

// function removeDuplicates(arr){

//   let filterArr=arr.filter((num,i,a)=>a.indexOf(num)==i)

//   let reduceArr=arr.reduce((acc,curr)=> {
//     if(!acc.includes(curr)){
//           acc.push(curr)
//   }
// return acc
// },[])

// return reduceArr

// return [...new Set([...arr])]

// }

// console.log(removeDuplicates([1,2,2,3,4,4]));



//4. Merge two sorted arrays into one sorted array.


// function mergeTwosortedArr(a,b){

// let merged=[]; let i=0; let j=0;

//   while (i < a.length && j < b.length) {
//     if (a[i] < b[j]) {
//       merged.push(a[i]);
//       i++;
//     } else {
//       merged.push(b[j]);
//       j++;
//     }
//   }
// console.log(merged);

// return [...merged,...a.slice(i),...b.slice(j)]
// }

// console.log(mergeTwosortedArr([1,5,4],[7,8,9,5]));

//4. Rotate array by k positions.

// function rotate(arr,k){
//     k=k%arr.length;

//     return [...arr.slice(-k),...arr.slice(0,arr.length-k)]
// }
//  console.log(rotate([1,2,3,4,5], 2));



//5. Find the pair with sum = target (two-sum).

// function twoSum(arr,k){

//     let map=new Map();

//     for(let i=0;i<arr.length;i++){
//         let n=k-arr[i];
//         if(map.has(n)){
//            return [n,arr[i]]
//         }

//         map.set(arr[i],i)
//     }
// return -1
// }
// console.log(twoSum([2,7,11,15,5,4], 9));



// 6.find Missing number

// function missingNumber(num){

//     let n=num.length+1;
//     let sum=(n*(n+1))/2;

//     let arr=num.reduce((acc,curr)=>acc+curr,0)

//     return sum-arr

// }
// console.log(missingNumber([1,2,4,5]));


// 7.Find the first repeating element.

// function repeatElement(arr){
// let num =new Set();

// for(let i of arr){
//     if(num.has(i)){
//         return i
//     }
//     num.add(i)
// }
// return -1
// }
// console.log(repeatElement([1,3,4,3,2]));

//8.

// ✅ Q9. Count frequency using Map

// function freq(arr){

//     let map={}

//     for(let i of arr){
//         map[i]=(map[i] || 0) +1;
//     }
// return map
// }

// console.log(freq([1,1,2,3,3,3]))


// function freq(arr){

//     let map=new Map()

//     for(let i of arr){
//         map.set(i,(map.get(i) || 0 )+1)
//     }
// return map
// }

// console.log([...freq([1,1,2,3,3,3])])

//Move all zeroes to end keeping the order.


// function moveZero(arr){
//     let pos=0;
//     for(let i of arr){
//         if(i!==0){
//             arr[pos++] =i
//             console.log(arr);
            
//         }
//     }
//     while(pos<arr.length){
//         arr[pos++]=0
//     }
// }
// console.log(moveZero([0,1,0,3,12]));


// function reverse(str) {

//     // let arr=str.split("").reverse("").join("");
//     // return arr
//     let newArr=str.split("").reduce((acc,curr)=>curr+acc,"")
// return newArr
// }
// console.log(reverse("hello"));


// ✅ Q12. Check palindrome
// function isPalindrome(str) {

//     let check=str.trim("").split("").reverse().join("")
//     return check == str
// }

// console.log(isPalindrome("racecar"));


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

//     let vowels="aeiouAEIOU";
// let count=0;
//     for(let i of str){
//         if(vowels.includes(i)){
//              count++
//         }
//     }
//  return count
// }
// console.log(countVowels("javascript"));


// ✅ Q14. Longest word in a sentence


// function longest(arr){

//     let newArr=arr.split(" ").reduce((a,c)=>(a.length >c.length)? a:c,"")
//     return newArr
// }

// console.log(longest("I love javascript programming"));


// ✅ Q15. Remove duplicates in string
// function removeDup(str) {
//   let arr=str.split("").filter((a,i,ar)=>ar.indexOf(a)===i)
  
//   return arr.join("")
  
// }
// console.log(removeDup("aaabbccddeef"));


// ✅ Q16. Character frequency

// function freq(str) {
// let map={}
// for(let i of str){
//     map[i]=(map[i] || 0) + 1
// }
// return map
// }
// console.log(freq("banana"));


// ✅ Q17. First non-repeating character
// function firstNonRepeat(str) {
//   const map = {};

// for(let i of str){
//     map[i]=(map[i] || 0)+1
// }  

// for(let i=0;i<str.length;i++){
//     if(map[str[i]]==1){
//        return str[i]       
//     }
// }
// return -1

// }
// console.log(firstNonRepeat("loveleetcode"));

// ✅ Q18. Reverse words in a sentence
// function reverseWords(str) {
//   return str.split(" ").reverse().join(" ");
// }

// console.log(reverseWords("Hello world from js"));



// ✅ Q19. Check anagram
// function isAnagram(a, b) {
// let arr=(str)=>str.split("").sort().join("")
// return arr(a)==arr(b)

// }

// console.log(isAnagram("listen", "silent"));


// ✅ Q20. Capitalize first letter of every word
// function capitalize(str) {
// let arr=str.split(" ").map((a)=>a[0].toUpperCase()+a.slice(1)).join(" ")
// console.log(arr);

// }

// console.log(capitalize("welcome to javascript"));



// function deepClone(obj) {
//   return structuredClone(obj);
// }

// const user = { name: "John", skills: { js: true } };
// const cloned = deepClone(user);
// console.log(cloned);

// cloned.skills.js = false;

// console.log(user.skills.js);   // true
// console.log(cloned.skills.js); // false


// const user = { name: "John", skills: { js: "Yes" } };
// const copy = { ...user };

// copy.skills.js = "No";
// copy.name = "Doe";
// console.log(user.name,"shallow");

// console.log(user.skills.js);



// function deepClone(obj) {
//   if (obj === null || typeof obj !== "object") {
//     return obj;
//   }

//   const copy = Array.isArray(obj) ? [] : {};

//   for (let key in obj) {
//     copy[key] = deepClone(obj[key]);
//   }

//   return copy;
// }
// const user = { name: "John", skills: { js: "Yes" } };
// const clonedUser = deepClone(user); 

// clonedUser.skills.js = "No";
// clonedUser.name = "Doe";
// console.log(user.name,"deep");

// console.log(user.skills.js);


// console.log([] == ![]);
// console.log([]== false);
// console.log([]==0);
// console.log({}== !{});

// console.log("2">"10");

// console.log("2">10);

// console.log("2"<10);

// console.log("2"<"10");

// console.log(null>0);

// console.log(null<0);

// console.log(null==0)



// 🔥 Q22. Check if two objects are equal (shallow compare)
// function isEqual(obj1, obj2) {
//   let k1=Object.keys(obj1);
//   let k2=Object.keys(obj2);
// if(k1.length!==k2.length){
//     return false
// }
  
// for(let key of k1){
//     if(obj1[key]!==obj2[key]){
//     return false
//     }
// }
// return true
// }

// console.log(isEqual({ a: 1, b: 2 }, { a: 1, b: 2 }));


// function maxSubArray(arr){

//     let curr=0;
//     let max=0;
//     for(let i=0;i<arr.length;i++){
//         curr=Math.max(arr[i],arr[i]+curr);
// console.log(curr);

//         max=Math.max(curr,max)
//         console.log(max,"max");
        
//     }
// return max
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
// let map={};
// let ans=[]
// for(let i of arr){
//     map[i]=(map[i] ||0) +1;
//     if(map[i]>1){
//       ans.push(i)
//     }   
// }
// return ans

// }

// console.log(findDuplicates([1,2,3,2,4,3,5]));


// 🚀 Q39. Intersection of two arrays
// function intersection(arr1, arr2) {

//    const set=new Set(arr1);
//    let arr=arr2.filter((a)=>set.has(a));
//    return arr

// }

// console.log(intersection([1,2,3], [2,3,4]));


// 🚀 Q40. Chunk array into groups
// function chunk(arr, size) {
// let newArr=[];
// for(let i=0;i<arr.length;i+=size){
//       newArr.push(arr.slice(i,i+size))
// }
// return newArr
// }

// console.log(chunk([1,2,3,4,5,6], 2));



// 🚀 Q41. Longest substring without repeating characters (Sliding Window)
// Example

// Input → "abcabcbb"
// Output → 3 ("abc")

// ✅ Solution
function longestUniqueSubstring(str) {

let set=new Set();
let left=0; let right=0; let maxLength=0;   

    for(let i of str){

        while(set.has(i)){
            set.delete(str[left]);
            left++;
        }
        set.add(i);
        maxLength=Math.max(maxLength,right-left+1);
        right++;
    }
    return maxLength;
       


}

console.log(longestUniqueSubstring("abcabcbb"));





