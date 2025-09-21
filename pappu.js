
// 🧩 Questions:
// 1. addTwoNumbers
// Write a function that takes two numbers and returns their sum.


// 2. subtractNumbers
// Create a function that takes two numbers and returns the result of the first number
// minus the second.


// 3. multiplyNumbers
// Write a function that multiplies two numbers and returns the result.


// 4. divideNumbers
// Create a function that takes two numbers and returns the result of dividing the first by
// the second.


// 5. getRemainder
// Write a function that takes two numbers and returns the remainder when the first
// number is divided by the second.
// function remainder (num1 , num2 ){
//     return (num1 % num2)
// }
// console.log(remainder(100, 30));
// console.log(remainder(500, 30));
// console.log(remainder(900, 30));


// 6. isPositive
// Write a function that checks if a number is positive. If it is, return "Positive",
// otherwise return "Not Positive"
// function isPositive(num) {
	// if (num > 0) {
		// return "Positive";
	// } else {
		// return "Not Positive";
	// }
// }
// console.log(isPositive(10));



// 7. isNegative
// Create a function that checks if a number is negative. If it is, return "Negative", else
// return "Not Negative".
 function isnegative (num){
    if (num < 0 ){
        return "negative";
    }else{
        return"not negative";
    }
 }


 console.log(isnegative(0));

 
// 8. checkEven
// Write a function that takes a number and returns "Even" if the number is even,
// otherwise "Odd".
    function iseven (num ){
        if (num % 2 === 0) {
            console.log("even number");
            
        }else if (num === ""){
            console.log("please enter a valid number ");
            

        }else{
            console.log(" not even number");

        }
    }
iseven(5)
// 9. isEqual
// Write a function that takes two numbers and returns "Equal" if they are the same,
// otherwise "Not Equal".
 function equal (num1 , num2 ){
    if (num1 === num2 ){
        return("equal number ");
    }else {
        return("not equal !");
    }
 }
 console.log(equal(3,3));

 


// 10. compareNumbers
// Create a function that returns "Greater" if the first number is greater than the second,
// else return "Smaller".
   function comparative (num1 , num2 ){
    if (num1 > num2 ){
        return(" greater ");
    }else{
        return(" smaller")
    }
   }
   console.log(comparative(100,15));
   


// 11. getFullName
// Write a function that takes a first name and last name, and returns the full name.
  function fullname (firstname , lastname ){
    return(" your full name is " + firstname+""+lastname)

  }
  console.log(fullname ("abdul","ghafoor"));

  

// 12. getGrade
// Create a function that takes a number (0–100) and returns:
// ● "Pass" if the score is 40 or more
// ● "Fail" if it is less than 40
  function result (score){
    if (score >= 40 ){
        return("you have passed")
    }else{
        return("you have not passed !");
    }
  }
  console.log(result (30));
  


// 13. isTeenager
// Write a function that takes an age and returns "Teenager" if the age is between 13
// and 19, otherwise return "Not a Teenager".
  function checkage (age ){
    if (age > 12 && age < 20 ){
        return(" teenager ");
    }else{
        return(" not teenager ");
    }
  }
   console.log(checkage(18));


   

// 14. greetUser
// Write a function that takes a name and returns a greeting like "Hello, Ahmed!".
function greetuser(username ){
    return(" hello "+ username + "!");
}
console.log(greetuser("abdul ghafoor "));



// 15. isEligibleToVote
// Create a function that takes age and returns "Eligible" if age is 18 or above,
// otherwise "Not Eligible".
    function able (age ){
        if ( age >= 18 ){
            return(" you are eligible ");
        }else{
            return(" you are not eligible ")
        }
    }
     console.log(able (17));
     

// 16. findAbsoluteValue
// Write a function that returns the absolute value of a number (no Math.abs, use if-else
// only).
// function findAbsoluteValue(num1 , num2 ) {
//     if (num < 0) {
//         return -num;
//     } else {
//         return num;
//     }
// }
// console.log(findAbsoluteValue(-5));


// 17. checkTemperature
// Write a function that takes a temperature and returns:
// ● "Hot" if temperature is above 30
// ● "Cold" if below 10
// ● "Normal" otherwise
  function checkTemperature(temp) {
    if (temp > 30) {
        return "Hot";
    } else if (temp < 10) {
        return "Cold";
    } else {
        return "Normal";
    }
}
console.log(checkTemperature(12));


// 18. getTriangleType
// Create a function that takes 3 sides and returns:
// ● "Equilateral" if all are equal
// ● "Isosceles" if any two are equal
// ● "Scalene" if all are different
   function getTriangleType(side1, side2, side3) {
    if (side1 === side2 && side2 === side3 && side3 === side1) {
        return "Equilateral";
    } else{
        return(" not equilateral");
    }
}
    console.log(getTriangleType(10,10,10));
    


// 19. calculateDiscountedPrice
// Write a function that takes a price and discount percentage, and returns the discounted
// price.
  function calculateDiscountedPrice(price, discountPercent) {
    
    var discountAmount = (price * discountPercent) / 100;
    return price - discountAmount;
  }

  console.log(calculateDiscountedPrice(100, 20)); // Example usage
  


// 20. isPasswordValid
// Write a function that takes a password and checks if its length is 8 characters or more.
// Return "Valid Password" or "Too Short".
 function ispasswordvalid(password){
    if ( password >= 8 ){
        return(" valid");
    }else {
        return(" not valid !");
    }
 }
 console.log( ispasswordvalid(12345678));
 