// Now use if/else statement
console.log("Now use if/else statement");
//scenario:
//An employee can login to the company system only if the password is corect
let isPasswordCorrect=true;
if(isPasswordCorrect){
    //If can the condition if condition is true then
    //the if statement cosole is run and program end
    console.log("Login Successful")
}
else{
    //If the if condition is false then else stement can print
        console.log("Incorrect Password")
}

//Now program for online order Approval
console.log("An online order Approve if");

let isPaymentDone=false;
if(isPaymentDone){          
    //condition true print "Approve the order"
    console.log("Approve the order")
}
else{
    //condition false "Reject the order"
    console.log("Reject the order")
}

//lets program for student result system
console.log("Now program for student result system");

let marks = 75;
if(marks>=50){
    console.log("The Student is Pass");   //Result ="The Student is Pass" 
}
else{
    console.log("The Student is Fail");
    }

    //let program for Office Attendece Check

    console.log("An employee is maked Present if they arrived on time other wise they or absent");

    let isOnTime=false;
    if(isOnTime){
        //The employee is late because the condition is false
        console.log("The employee is present")
    }
    else{
        console.log("The employee is late")
    }

        //Now let program for Discount eligibility

    console.log("An e-commerce website gives discount if the user is premum member other wise no discount ");
    let isPremiumUser = false;
    if(isPremiumUser){
        //result is no discount availibil because condition is false...
        console.log("Discount Applied")
    }
    else{
        console.log("NO Discount Availible")
    }

    //Multiple condition else/if
    console.log("program for employee performance raing system");
    
    let performanceScore = 75;
    //the result is "Excelent because the number is less tha 90 and greater than 70"
   if(performanceScore<=90)
   {
    console.log("Excellent")
   }
   else if(performanceScore<=70){
    console.log("Good")
   }
   else if(performanceScore<=50){
    console.log("Average")
   }
   else{
    console.log("poor")
   }
   