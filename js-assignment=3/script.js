//we use arthimatic operator
console.log("addition Operation")
let num1=10;
let num2=20;
// calculate=num1+num2;
// console.log(calculate);

//lets creat subtraction
console.log("Subtraction operation")
console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1-num2);

//lets create Multiplication
console.log("Multiplication Operation")
console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1*num2);

//lets create Division Operation
console.log("Division Operation")
console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1/num2);

//lets create Modulus Operation
console.log("Modulus Operaion")
console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1%num2);

//Now lets stars Assignments operator
 //the += assignment means a=a+b; its shotcut
 console.log("Here we can perform Assignments operatior")
 console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1+=num2); //num1=num1+num2


//Now  we use =
console.log("num1 =",num1);// num1=30
console.log("num2 =",num2); //num =20
console.log("Result =",num1=num2); //result=20

//-=                      now update value is
console.log("use -=")
console.log("num1 =",num1); //20
console.log("num2 =",num2);//20
console.log("Result =",num1-=num2); //0

//*=
console.log("we use *=");
console.log("num1 =",num1); //0
console.log("num2 =",num2);//20
console.log("Result =",num1*=num2);//20
// /=

console.log("we use /=");
console.log("num1 =",num1);
console.log("num2 =",num2);
console.log("Result =",num1/=num2);

// Now lets work on Comparission operator
 console.log("creater two variable and use comparision opearator");
  //now create two variables
//   let num3="70";
let num3=60;
  let num4=70;

//equal to(==)

 /*Note: == is only see the value if i can write 
   both value is same(70) but the fist one is string("70") then the result
   is "true" becuase they cannot see the data type   */

console.log("num3 =",num3);
console.log("we use ==");    
console.log("num4 =",num4);
console.log("Result =",num3==num4);   

//use ===(strict equal to)

 /*Note: === is  see the value and also data type if i can write 
    both value is same(70) but the fist one is string("70") then the result
     is "false" becuase they can see the data type and also value   */

console.log("use ===");
console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3===num4); //=== also see the data type of variable

//now use not equal(!=)
console.log( "use of  !=( not equal) ");

console.log("use !=");
console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3!=num4); // result = true ( because 60 not equal to 70)

//Now use Greater than(>)

console.log("use Greater than (>)");

console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3>num4); //result = false(besause 60 is not greater than 70)

//Now use Less than (<)
console.log("use Less than(<)")
console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3<num4);//result = true (60 is less than 70)

//Now use greater than or equal to (>=)
console.log("use Greater than or equal(>=)")

console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3>=num4);// result = false(because 60 is not equal or greater than 70)

// Now use Less than or equal(<=)

console.log("use Less than(<=)")
console.log("num3 =",num3);
console.log("num4 =",num4);
console.log("Result =",num3<=num4); //Result = true(60 less than 70)

// Now write step 5 (Expressions)

/* we write blow an example of a " small shoes shope" which we can
 write quantityl of all shoes and also per shoes rate 
 and then total of all shoes*/
console.log("Now write Expression")
let total_Quantity_of_shoes=50;
let per_shoes_Rate=700;
console.log("Per Shoes Rate =",per_shoes_Rate);
console.log("total Quantity of Shoes =",total_Quantity_of_shoes);
let Total_Quantity_Rate = total_Quantity_of_shoes*per_shoes_Rate;
console.log("Total Quantity Rate =", Total_Quantity_Rate);

//second example of expression is result card
console.log("printing result card")
let English=75;
let urdu=66;
let math=45;
let physics=45;
console.log("English = ",English);
console.log("Urdu = ",urdu);
console.log("Math = ",math);
console.log("Physics = ",physics);
console.log("total marks  of all subject =",English+urdu+math+physics);
