console.log("program for Employee Role Access System ");
let role = prompt("Enter your role ( admin/manager/ developer/intern)");
// above we enter a role name to access"aske user for employee name""


switch (role) {      /* Decide access level using switch  */
     case "admin":      //check the first case if true then print alert message of first case and break the programe
        alert("Full syster access");
        break;             // A break statement is stop the program and return a value

        case "manager":
            alert("Team management access");
            break;

            case "developer":

            alert("To give code access");
            break;

            case "intern":
                alertaa("give limited access");
                break;

          default:       //if the value is incorrec or the input value is note in the cases then the default statement is run and return a mesage and end the programe
            alert("invalid role access");
}

console.log(" Online payment method selection ");

let paymentMethod = prompt("Chose your payment method ( credit/ debit/upi/code )")

switch (paymentMethod) {
     case "credit":
        alert("Your Payment Method Is Set On Cridet");
        break;

        case "debit":
            alert("Your Payment Method Is Set On  debit");
            break;

            case "upi":
                alert("Your pyment Method Is Set  On upi");
                breakl
                
                case "cod":
                    alert("Your Payment Method Is Set On cod");
                    break;

                    default:
                        alert("Access Denied");
            }

            console.log("code for order status checker");
            //work like above swich statement which i discuss in comment
            let  status = prompt("Enter Order Status ( placed/shipped/delivered/cancelled)")
            switch(status ){
                case "placed":
                    alert("your order is    placed  now");
                    break;

                    case "shipped":
                        alert("your order is shipped  now");
                        break;

                        case "delivered":
                            alert("your order is  delivered  now ")
                            break;

                            case "cancelled":
                                alert("your order is cancelled now");
                                break;

                                default:
                                    alert("you have no order");
            }

            console.log("office working day checker ");

            let dayName = prompt("enter day name ( Monday/ tuesday / wednesday / thursday / friday / saturday) /  sunday");
            //worke like above swith statement
            switch(dayName){

                case "Monday":
                    alert("Today is working day ")
                    break;

                    case "tuesday":
                        alert("today is project day")
                        break;

                        case "wednesday":
                            alert("today is practical working day")
                            break;
                            case "thursday":
                                alert("today is working day ")
                                break;

                                case "friday":
                                    alert("today is half day")
                                    break;

                                    case "saturday":
                                        alert("today is holiy dat")
                                        break;

                                        case "sunday":
                                            alert("today is holiday ")
                                            break;

                                            default:
                                                alert("you enter invalid value' please try again");
            }




            

