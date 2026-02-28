// Here we can use logical operator
/*
truth table for ANd
a     &&   b     result
false     false     false
true       false    flase
false       true    false
true        true    true
....  both condition should be true for truth value
other wise the result will be false
*/
console.log("use logical And");
let age=18;
let feepaid=false;
if(age>=18 && feepaid==true){
    //result=false
    console.log("student can allowed for exame");

}
else{
    console.log("student cannot allowed for exame");
    
}

//now code for oR(||))
let emailCorrect=true;
let phoneNumber=false; 
/*Here the console is see in if condition if one of them is true
then the condition is true if both are false the 
condition is false because in "oR" operator 
a     ||   b     result
false     false     false
true       false    true
false       true    true
true        true    true
  ... from the above truth table you can see minimum one 
  condition should be true for truth value&*/
if(emailCorrect||phoneNumber==true){
    //result =true 
    console.log("student can login");
}
else{
    console.log("student cannot login");
}


//logical not (!)
/*truth table
   a     !    b
   true      false
   false     true
   */
console.log("use logical !");
 
let isBlock=false;
if(!isBlock){      //the actual value of isBlock is false
                  //but when we write !isBlock its value "true"
    console.log("Access allowed");

}
else{
    console.log("Not denied");
}
//now let combined the logical oprator
 console.log("combined logical operator");
//  let isLogedIn = true;
 let isLogedIn = false; // condition false because because in && operation both value should be true
 let isPremium = false;
 let hasCoupon = true;

 if(isLogedIn && isPremium || hasCoupon==false){
    /* with the first statement line(66) the condition is true because "isLogedIn" is true
    and "hasCoupon" is also true in OR opeation 
    only one should be "true"
    So the condition is true ....
    with second statement line(67) condition is false
    */
    console.log("A user gets A special discount")
 }
 else{
    console.log(" User cannot get a Special discount")
 }
