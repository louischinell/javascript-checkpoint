// String Manipulation Functions

function reverse(string) {
    return string.split("").reverse().join("");
  }

function countCH(string) {
    return string.split('').length
}

function capitalize(string) {
    return string.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

}

// Array functions

arr = [12, 534, 53, 0, 245, 19]

function minmax(array) {
    let minN = Math.min(...array)
    let maxN = Math.max(...array)

    return console.log (`The maximum value in this array is ${maxN}`)
       + console.log (`The minimum value in this array is ${minN}`)
}

function findSum(array) {
    return array.reduce((x, y) => x + y)
}

function filterFN(array) {
    return array.filter((num) => num % 2 === 0)
}

// Mathematical Functions

function factorialFN(n) {

    let finalNum = 1
    for (let i = 1; i <= n; i++) {
        finalNum *= i
    }
    return finalNum
}

function isPrimeNum(n) {
    if (n <= 1) return console.log(n +' isn\'t a prime number')
    else if (n !== 2 && n % 2 === 0) return console.log(n +' isn\'t a prime number')
    else if (n === 2) return console.log(n +' is a prime number')
    else 
        for (let i = n-1 ; i > 1 ; i--) {
           if (n % i === 0) {
            return console.log(n +' isn\'t a prime number')
           } 
        }
        console.log(n +' is a prime number')
}

function fibonacciFN(n) {
  //  0 1 1 2 3 5 8 13 21 34
   if (n<0) return 'Error. Please enter positive values only.'
   else if (n === 0 || n=== 1) return 0;
   else {
    let sequence = [0, 1]
    let a = 0, b = 1;
    
   for (let i = 2; i < n; i++) {
     const next = a + b; 
     a = b;             
     b = next;        
     sequence.push(b)
   }
   return sequence
   }
   
}

