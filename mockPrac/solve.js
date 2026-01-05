// // 1. Reverse a string without using reverse()

const { time } = require("console");

// function reverseString(str) {

//      [...str].reverse().join("");

//   Array.from(str).reverse().join("");

//   const arr=str.trim().split("").reverse().join("");
//   console.log(arr);

//   const arr1=str.replace(/\s+/g, " ").trim().split("").reverse().join("");
//   console.log(arr1);

//   let arra = "";
//   for (let i = str.length-1; i >= 0; i--) {
//     arra += str[i];
//   }
//   return arra;
// }

// console.log(reverseString("abcdefghij"));

// 2. Check if a string is a palindrome

// function isPalindrome(str) {

//     const arr=str.replace(/\s+/g, " ").trim().split("").reverse().join("")

//     return arr == str
// }

// console.log(isPalindrome("a mam a"));

// 3. Count vowels in a string

// function countVowels(str) {
//   const vowels = "aeiouAEIOU";

//   let count = 0;
//   for (let i of str) {
//     if (vowels.includes(i)) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countVowels("jdfhgurhseiug"));


// 4. Find the largest number in an array

// function largestNumber(num){

//     let res=num.reduce((a,b)=> a <b?b:a,0)
//     return res

//     let left=0; let right=num.length-1;
// let largest=null
//     while(left<right){
//         if(num[left]<num[right]){
//             left++
//             largest=num[right];
//         }
//         else if(num[left]>num[right]){
//            right--
//            largest=num[left]
//         }

//     }
//     return largest

// }

// console.log(largestNumber([1,2,3,4,5,6,8,9,7]));


// // 5. Find the second largest element in an array


// function secondLargest(num){
//     let first=-Infinity;
//     let second=-Infinity;
//     for(let i of num){
//         if(i>first){
//             second=first;
//             first=i;
//         }
//         else if(i>second && i!=first){
//             second=i;
//         }   

//     }
//     return second;
// }
// console.log(secondLargest([5,7,8,9,4,5,10]));
// // space=o(1);
// // time=O(n);


// // 6. Remove duplicates from an array without using Set

// function removeDuplicates(arr) {
//     // const result = [];  
//     // for (let i = 0; i < arr.length; i++) {
//     //     if (!result.includes(arr[i])) {
//     //         result.push(arr[i]);
//     //     }       
//     // }
//     // return result.join("");

//     // const freq={};
//     // const result=[];    
//     // for(let i=0;i<arr.length;i++){
//     //     if(!freq[arr[i]]){
//     //         freq[arr[i]]=1;
//     //         result.push(arr[i]);
//     //     }       
//     // }    return result.join("");
//     // const sortedArr = arr.split('').sort(); 

//     // const result = [];
//     // for (let i = 0; i < sortedArr.length; i++) {
//     //     if (sortedArr[i] !== sortedArr[i + 1]) {
//     //         result.push(sortedArr[i]);
//     //     }
//     // }   return result.join("");

//     // const ans=arr.split('').filter((item,index)=>{
//     //     return arr.indexOf(item)===index
//     // })
//     // return ans.join("");

//     // const uniqueChars = {};
//     // let result = '';    
//     // for (let i = 0; i < arr.length; i++) {
//     //     if (!uniqueChars[arr[i]]) {
//     //         uniqueChars[arr[i]] = true;
//     //         result += arr[i];
//     //     }   
//     // }    return result;

//     // const res=arr.split('').reduce((acc,curr)=>{
//     //     if(!acc.includes(curr)){
//     //         acc+=curr
//     //     }   
//     //     return acc;
//     // },"")
//     // return res; 

// }

// console.log(removeDuplicates("jkhgjygyufytd"));


// // 7. Find the frequency of elements in an array

// function frequencyElements(arr) {
//     let freqe={};
//     for(let i of arr){
        
//         freqe[i]=(freqe[i] || 0)+1;
//     }
//     return freqe;
// }

// console.log(frequencyElements([1,2,2,3,4,4,5,1,6,7,8,8,9]));

// function mostFrequent(arr) {
//   const freq = {};
//   let maxCount = 0;
//   let result = null;

//   for (let num of arr) {
//     freq[num] = (freq[num] || 0) + 1;

//     if (freq[num] > maxCount) {
//       maxCount = freq[num];
//       result = num;
//     }
//   }

//   return result;
// }

// console.log(mostFrequent([1,2,2,3,3,3,4,4]));


// function firstNonRepeating(str) {
//   const freq = {};

//   for (let ch of str) {
//     freq[ch] = (freq[ch] || 0) + 1;
//   }

//   for (let ch of str) {
//     if (freq[ch] === 1) {
//       return ch;
//     }
//   }

//   return null;
// }

// console.log(firstNonRepeating("aabbcde"));
// 8. Reverse an array without using reverse()

 function reverseArray(arr) {
    let left=0; let right=arr.length-1;
    while(left<right){
        //swap
        let temp=arr[left];
        arr[left]=arr[right];
        arr[right]=temp;    
        left++;
        right--;
    }
    return arr;
 }  
    console.log(reverseArray([1,2,3,4,5]));

    time=O(n);
        space=O(1);
// 🌟 Easy Level (1–15)
// 9. Check if two strings are anagrams

function areAnagrams(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    const freq = {};

    for (let ch of str1) {
        freq[ch] = (freq[ch] || 0) + 1;
    }   
    for (let ch of str2) {
        if (!freq[ch]) {
            return false;
        }   
        freq[ch]--;
    }
    return true;
}

console.log(areAnagrams("listen", "silent"));   
time=O(n);
space=O(1);
// 10. Return the longest word from a sentence
function longestWord(sentence) {
    const words = sentence.split(" ");
    let longest = "";
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }       

    }
    return longest;
}       
// 11. Find the index of a target in an array (without indexOf)
function findIndex(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
console.log(findIndex([1, 2, 3, 4, 5], 3));


// 12. Sum of all numbers in an array
function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }   
    return sum;
}
console.log(sumArray([1, 2, 3, 4, 5]));

time
=O(n);
space=O(1);

// 13. Factorial of a number (loop or recursion)


function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }   

    return n * factorial(n - 1);
}
console.log(factorial(5));

time=O(n);
space=O(n); // due to recursion stack

// 14. Count digits in a number

function countDigits(num) {
    let count = 0;
    while (num !== 0) {
        num = Math.floor(num / 10);
        count++;
    }   
    return count;
}

console.log(countDigits(1234567890));


time=O(d); // d is number of digits
space=O(1);

// 15. Find the smallest value in an array
function smallestNumber(arr) {
    let smallest = arr[0];

    for (let num of arr) {
        if (num < smallest) {
            smallest = num;
        }   
    }
    return smallest;
}
console.log(smallestNumber([5, 3, 8, 1, 4]));
time=O(n);
space=O(1);
// 🌟 Medium Level (16–30)
// 16. Rotate an array by K positions
function rotateArray(arr, k) {
    const n = arr.length;
    k = k % n; // In case k is greater than n
    reverse(arr, 0, n - 1);
    reverse(arr, 0, k - 1);
    reverse(arr, k, n - 1);
    return arr;
}       
function reverse(arr, start, end) {
    while (start < end) {
        let temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;
        start++;
        end--;
    }
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));
time=O(n);
space=O(1);

function rotateArray(arr, k) {
  const n = arr.length;
  k = k % n;   // handle k > n

  const rotated = arr.slice(n - k).concat(arr.slice(0, n - k));
  return rotated;
}

console.log(rotateArray([1, 2, 3, 4, 5], 2));
time=O(n);
space=O(n);



// 17. Find missing number from 1 to N

function findMissingNumber(arr, N) {
    const numSet = new Set(arr);

    for (let i = 1; i <= N; i++) {
        if (!numSet.has(i)) {
            return i;
        }   

    }
    return null; // if no number is missing
}

console.log(findMissingNumber([1, 2, 3, 5], 5));
time=O(n);
space=O(n);

// function findMissingNumber(arr, N) {
//     const expectedSum = (N * (N + 1)) / 2;
//     const actualSum = arr.reduce((acc, num) => acc + num, 0);
//     return expectedSum - actualSum;
// }   
// console.log(findMissingNumber([1, 2, 3, 5], 5));


// 18. Find the first non-repeating character in a string

function firstNonRepeatingCharacter(str) {
    const freq = {};

    for (let ch of str) {
        freq[ch] = (freq[ch] || 0) + 1;
    }

    for (let ch of str) {
        if (freq[ch] === 1) {
            return ch;
        }
    }
    return null;
}

console.log(firstNonRepeatingCharacter("swiss"));
time=O(n);
space=O(n);




// 19. Move all zeros to the end of the array

// Example: [0,1,0,3,12] → [1,3,12,0,0]
function moveZerosToEnd(arr) {
    let nonZeroIndex = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[nonZeroIndex] = arr[i];
            nonZeroIndex++;
        }   
    }
    while (nonZeroIndex < arr.length) {
        arr[nonZeroIndex] = 0;
        nonZeroIndex++;
    }   
    return arr;
}

console.log(moveZerosToEnd([0, 1, 0, 3, 12]));
time=O(n);
space=O(1);



// 20. Print FizzBuzz from 1 to 100


for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }
}
    time
=O(1);
space=O(1);


// 21. Flatten a nested array

// Example: [1,[2,[3]]] → [1,2,3]

function flattenArray(arr) {
    const result = [];
    function flattenHelper(subArr) {

        for (let item of subArr) {
            if (Array.isArray(item)) {
                flattenHelper(item);
            } else {
                result.push(item);
            }   
        }
    }
    flattenHelper(arr);
    return result;
}
console.log(flattenArray([1, [2, [3]]]));
time=O(n);
space=O(n);

// 22. Find intersection of two arrays
// Example:
// [1,2,3] & [2,3,4] → [2,3]
function intersection(arr1, arr2) {
    const set1 = new Set(arr1);
    const result = [];

    for (let num of arr2) {
        if (set1.has(num)) {
            result.push(num);
            set1.delete(num); // To avoid duplicates in result
        }   
    }
    return result;
}
console.log(intersection([1, 2, 3], [2, 3, 4]));
time=O(n);
space=O(n); 

// 23. Find union of two arrays
function union(arr1, arr2) {
    const set = new Set(arr1);
    for (let num of arr2) {
        set.add(num);
    }   
    return Array.from(set);
}
console.log(union([1, 2, 3], [2, 3, 4]));
time=O(n);
space=O(n);
// 24. Find longest substring without repeating characters
function longestSubstringWithoutRepeating(str) {
    let start = 0;
    let maxLength = 0;
    const charIndexMap = {};    
    for (let end = 0; end < str.length; end++) {
        const currentChar = str[end];   
        if (charIndexMap[currentChar] !== undefined && charIndexMap[currentChar] >= start) {
            start = charIndexMap[currentChar] + 1;
        }   
        charIndexMap[currentChar] = end;
        maxLength = Math.max(maxLength, end - start + 1);
    }   
    return maxLength;
}
console.log(longestSubstringWithoutRepeating("abcabcbb"));
time=O(n);
space=O(n);

// 25. Capitalize first letter of each word
function capitalizeFirstLetter(sentence) {
    const words = sentence.split(" ");  
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}
console.log(capitalizeFirstLetter("hello world from javascript"));
time=O(n);
space=O(n);
// 26. Convert Roman numeral to integer


function romanToInteger(roman) {
    const romanMap = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };    
    let total = 0;  
    for (let i = 0; i < roman.length; i++) {
        const currentVal = romanMap[roman[i]];
        const nextVal = romanMap[roman[i + 1]];
        if (nextVal && currentVal < nextVal) {
            total -= currentVal;
        } else {
            total += currentVal;
        }
    }

    return total;
}

console.log(romanToInteger("XIV"));
time=O(n);
space=O(1);
// 27. Find pair of numbers whose sum is target     

function findPairWithSum(arr, target) {
    const numSet = new Set();           
    for (let num of arr) {
        const complement = target - num;
        if (numSet.has(complement)) {
            return [complement, num];
        }   
        numSet.add(num);
    }

    return null; // if no pair found
}

console.log(findPairWithSum([2, 7, 11, 15], 9));
time=O(n);
space=O(n); 

// 28. Check if array is sorted
function isArraySorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }   
    }       
    return true;
}

console.log(isArraySorted([1, 2, 3, 4, 5]));
time=O(n);
space=O(1); 

// 29. Chunk an array into groups of N
// Example:
// [1,2,3,4,5], n=2 → [[1,2],[3,4],[5]] 
function chunkArray(arr, n) {
    const result = [];
    for (let i = 0; i < arr.length; i += n) {
        result.push(arr.slice(i, i + n));
    }   
    return result;
}
console.log(chunkArray([1, 2, 3, 4, 5], 2));
time=O(n);
space=O(n);

// 30. Find longest consecutive sequence in array

// Example: [100, 4, 200, 1, 3, 2] → 4 (sequence: 1, 2, 3, 4)       
function longestConsecutiveSequence(arr) {
    const numSet = new Set(arr);
    let maxLength = 0;      
    for (let num of numSet) {
        if (!numSet.has(num - 1)) { // start of a sequence
            let currentNum = num;
            let currentLength = 1;           
            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentLength++;
            }           
            maxLength = Math.max(maxLength, currentLength);
        }   
    }
    return maxLength;
}   
console.log(longestConsecutiveSequence([100, 4, 200, 1, 3, 2]));
time=O(n);
space=O(n);


    // 🌟 Hard Level (31–40)
// 31. Implement debounce() function manually

function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }
        , delay);
    };
}

// Example usage:
// const debouncedFunction = debounce(() => console.log("Debounced!"), 300);
// window.addEventListener('resize', debouncedFunction);

console.log(debounce());


// 32. Implement throttle() function


function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function(...args) {
        if (!lastRan) {
            func.apply(this, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(() => {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(this, args);
                    lastRan = Date.now();
                }   
            }, limit - (Date.now() - lastRan));
        }   
    };
}   
console.log(throttle());
// 33. Implement deep clone of an object

// (Without using JSON.parse(JSON.stringify))

function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }   
    if (Array.isArray(obj)) {
        const arrCopy = [];
        for (let item of obj) {
            arrCopy.push(deepClone(item));
        }       
        return arrCopy;
    } else {
        const objCopy = {}; 
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                objCopy[key] = deepClone(obj[key]);
            }
        }       
        return objCopy;
    }   
}

console.log(deepClone({a:1, b:{c:2}}));


// 34. Print Fibonacci series up to N


function fibonacciSeries(N) {
    const series = [];
    let a = 0, b = 1;
    while (a <= N) {
        series.push(a);
        const next = a + b; 
        a = b;
        b = next;
    }
    return series;
}

console.log(fibonacciSeries(10));



// 35. Find maximum occurring character in a string

function maxOccurringCharacter(str) {
    const freq = {};
    let maxCount = 0;
    let result = null;
    for (let ch of str) {
        freq[ch] = (freq[ch] || 0) + 1;
        if (freq[ch] > maxCount) {
            maxCount = freq[ch];
            result = ch;
        }
    }
    return result;
}   
console.log(maxOccurringCharacter("javascript"));

// 36. Implement custom map() function

function customMap(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i, arr));
    }   
    return result;
}   
console.log(customMap([1, 2, 3], x => x * 2));

// 37. Implement custom filter() function

function customFilter(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result.push(arr[i]);
        }   
    }       

    return result;
}

console.log(customFilter([1, 2, 3, 4, 5], x => x % 2 === 0));

// 38. Implement custom reduce() function


function customReduce(arr, callback, initialValue) {
    let accumulator = initialValue;
    let startIndex = 0;

    if (accumulator === undefined) {
        accumulator = arr[0];
        startIndex = 1;
    }
    for (let i = startIndex; i < arr.length; i++) {
        accumulator = callback(accumulator, arr[i], i, arr);
    }

    return accumulator;
}
console.log(customReduce([1, 2, 3, 4], (acc, curr) => acc + curr, 0));


// 39. Check if a number is Armstrong number

// Example: 153 → 1³ + 5³ + 3³ = 153

function isArmstrongNumber(num) {
    const strNum = num.toString();
    const numDigits = strNum.length;
    let sum = 0;
    for (let ch of strNum) {
        sum += Math.pow(parseInt(ch), numDigits);
    }

    return sum === num;
}
console.log(isArmstrongNumber(153));



// 40. Implement a simple LRU cache logic

// (Least Recently Used)

function LRUCache(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
}
LRUCache.prototype.get = function(key) {
    if (!this.cache.has(key)) {
        return -1;
    }   
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
};
LRUCache.prototype.put = function(key, value) {
    if (this.cache.has(key)) {
        this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
        const firstKey = this.cache.keys().next().value;
        this.cache.delete(firstKey);
    }   
    this.cache.set(key, value);
};
// Example usage:
const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log(lru.get(1));
lru.put(3, 3);
console.log(lru.get(2));
console.log(lru);   

time=O(1);
space=O(capacity);



