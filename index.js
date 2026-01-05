// console.log([]==[])

// /**
//  * @param {string} sentence
//  * @return {boolean}
//  */
// var checkIfPangram = function(sentence) {

//     let letters="abcdefghijklmnopqrstuvwxyz"

//     for(let char of letters){
//         if(!sentence.includes(char)){
//             return false
//         }

//     }
//     return true
// };

// console.log(checkIfPangram("thequickbrownfoxjumpsoverthelazydog")) // true
// console.log(checkIfPangram("leetcode")) // false

// /**
//  * @param {string[]} sentences
//  * @return {number}
//  */
// var mostWordsFound = function(sentences) {

//     let max=0;

//     for(let words of sentences){
// let count=0;
// words= words.split(" ");
//           for(let word of words){
//           count+=1;

//         }
//         if(count>max){
//             max=count
//         }
//     }
// return max

// };

// console.log(mostWordsFound(["alice and bob love leetcode", "i think so too", "this is great thanks very much"]));

//  function mostWordsFound(sentences) {
//     return Math.max(...sentences.map(s => s.split(' ').length));
// }

// console.log(mostWordsFound(["alice and bob love leetcode", "i think so too", "this is great thanks very much"]));

// /**
//  * @param {number} num
//  * @return {number}
//  */
// var countDigits = function(num) {
//     let newNum=num;
// let count=0;
//     while(newNum>0){
//         let digit=newNum%10;
//         if(num%digit==0){
//           count++
//         }
//         newNum=parseInt(newNum/10)
//     }

//     return count
// };

/**
 * @param {string[]} words
 * @return {string}
 */
// var firstPalindrome = function (words) {
//   for (let word of words) {
//     let reverseWord = word.split("").reverse().join("");

//     if (reverseWord == word) {
//       return word;
//     }
//   }

//   return "";
// };

// console.log(firstPalindrome(["abc", "car", "ada", "racecar", "cool"]));

// var differenceOfSum = function(nums) {
//     let elementSum = 0;
//     let digitSum = 0;
//     for (let num of nums) {
//         elementSum += num;  
//         let newNum = num;
//         while (newNum > 0) {
//             let digit = newNum % 10;
//             digitSum += digit;
//             newNum = Math.floor(newNum / 10);
//         }
//     }
//     return Math.abs(elementSum - digitSum);
        
    
// };

// console.log(differenceOfSum([1,15,6,3])) // 9
// console.log(differenceOfSum([1,2,3,4])) // 0

/**
 * @param {string[]} operations
 * @return {number}
 */
var calPoints = function(operations) {
    let arr=[];
    // let prev=[]
for(let i=0;i<operations.length;i++){
  
   if(!isNaN(operations[i])){
 let num=Number(operations[i])
 arr.push(num)
   }else if(operations[i]=="C"){
    arr.splice(arr.length-1,1)
   }else if(operations[i]=="D"){
      
  arr.push(arr[arr.length-1]*2)
 
   }else if(operations[i]=="+"){
  arr.push(arr[arr.length-1]+arr[arr.length-2])
   }
}

console.log(arr)

let ans=arr.reduce((num,curr)=>num+curr,0)
console.log(ans)
return ans
};