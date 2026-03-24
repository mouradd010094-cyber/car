// window.alert("اهلا بك بمطاعم الرحمن");
// // document.write("<h1>hello</h1");
// console.log("hello");
// console.log("log");
// console.log("error");
// console.table("mourad,ahmed,mostafa");
// console.log("%chello","color:red");
// var myname="mourad"
// console.log("hello"+myname);
// console.log(typeof "mourad");
// console.log(typeof "17");
// console.log(typeof 17);
// console.log(typeof true);
// console.log(typeof false);
// console.log(typeof [12, 17, 18]); 
// console.log(typeof {name: "ahmed", age: 19, country: "eg"});
// console.log(typeof ["mo", "rad", "moh"]);
// console.log(typeof undefined);
// console.log(typeof null);
// var user="mourad";
// console.log(user);
// var userName="moh";
// console.log(userName);
// console.log("elzero\nschool");
// let desc = "mourad";
// let markup = `<h2>${desc}</h2>`; // Added backticks
// document.write(markup);

let cars = [
    {
        name: "Lamborghini Aventador",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800&q=80"

    },
    {
        name: "Porsche 911",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "BMW M4",
        image: "https://images.unsplash.com/photo-1616788494672-ec7ca25c2e1d?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Mercedes AMG GT",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80"
    }
];

let gallery = document.getElementById("car-gallery");

cars.forEach(car => {
   
    let card = `
    <div class="car-card">
        <img src="${car.image}" alt="${car.name}">
        <h3>${car.name}</h3>
        <p>${car.price}</p>
    </div>
`;
    gallery.innerHTML += card;
});
let form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // بيانات وهمية
    let correctEmail = "test@gmail.com";
    let correctPassword = "123456";

    if (email === correctEmail && password === correctPassword) {
        window.location.href = "prices.html";
    } else {
        error.textContent = "الإيميل أو الباسورد غلط ❌";
    }
});