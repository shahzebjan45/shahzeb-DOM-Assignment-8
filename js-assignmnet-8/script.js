//access nested obects values

const company = {
   name: "Tech solutions",
   employees:{
     emp1: {name: "Ali" , role: "Developer", salary: 80000 },
     emp2: {name:"sara", role: "Developer", salary: 70000}
   }

};
//now access the salary and role by .
console.log(company.employees.emp1.role);
console.log(company.employees.emp2.salary);

//task now update object properties

const product = {
    id: 101,
    name: "Headphone",
    price: 3500
};
//now the new price is 4000
console.log(  product.price = 4000);

//now work on task 3 obj in arr

const student = {
  name: "Ahmed",
  age: 20,
  subject:["math", "physics", "computer"]
};

//now print all subject
console.log(student.subject);

//now log the secod sunject
console.log(student.subject[1]); //we access the value of arr in obj

//task4 A school store's multiple student records
//Arry of Objects
const students= [
    {name: "Ayesha", marks:85},
    {name:"bilal", marks: 78},
    { name: "Hira", marks: 92}
];

console.log(students[0].name); //here i access the array of 0 index "name"

console.log(students[2].marks); // here i access the object in arry of last indices


//Task 5 nested object 
//user profile data in an application

const user ={
  username: "user123",
  profile:{ email:"shahzebjan324@gmail.com",
  address:{ city:"peshawar",
    zip:3400,
}
}
};
console.log(user.profile.email);
console.log(user.profile.address.city);// now i access the city 


//modifie nested object value

const order ={
  orderId:555,
  delivery:{
    status:"pending",
    days:5
  }

};
// console.log(order.delivery.status);

console.log(order.delivery.status="Delivered");

console.log(order.delivery);

//object with arry of object
//shoping card items

const cart={
  items:[
    {name: "shirt", price:2000},
    {name: "shoes", price:5000}
  ]
};
console.log(cart.items[1].name);
console.log(cart.items[0].price=2200);  //item update
console.log(cart.items[0]);//updated item log

//task 8 Add new properties

const mobile={
  brand:"Sumsung",
  model:"S21"
};
console.log(mobile.price=50000); //add new value price
console.log(mobile);

//Task 9 Loop through object properties

const car={
  brand:"Toyota",
  model:"corola",
  year: 2022
};

//Loop
for(let key in car){
  console.log(key + ":" + car[key]);
}

// task 10
//A resturent menue items
const menuItem ={
  name: "Burger",
  price: 450,
  available:true
};

console.log(menuItem.name);
console.log(menuItem.price);
menuItem.availabele=false;
console.log(menuItem);




