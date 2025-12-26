
  
document.addEventListener('DOMContentLoaded', function() {  
  // Target the form by its class or id from your HTML  
  // Your form uses class="my-form" and also has id="contact-form" in different parts  
  const form = document.querySelector('form.my-form') || document.getElementById('contact-form');  
  if (!form) return; // nothing to validate  

  // Input elements (match your IDs)  
  const nameInput = document.getElementById('namer');  
  const emailInput = document.getElementById('email');  
  const subjectInput = document.getElementById('subject');  
  const messageInput = document.getElementById('message');  

  // Error display elements (as per your HTML)  
  const nameError = document.getElementById('name-error');  
  const emailError = document.getElementById('email-error');  
  const subjectError = document.getElementById('subject-error');  
  const msgError = document.getElementById('msg-error');  
  const congrats = document.getElementById('congrats');  
  const errorSpan = document.getElementById('error');  

  // Utility: simple email validation  
  function isEmailValid(email) {  
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  
    return re.test(String(email).toLowerCase());  
  }  

  // Clear all errors and success messages  
  function clearMessages() {  
    nameError.textContent = '';  
    emailError.textContent = '';  
    subjectError.textContent = '';  
    msgError.textContent = '';  
    errorSpan.textContent = '';  
    congrats.textContent = '';  
  }  

  // Show a specific error  
  function showError(el, msg) {  
    if (el) el.textContent = msg;  
  }  

  // Validation logic  
  function validate() {  
    let valid = true;  
    clearMessages();  

    // Name: required, min length 2  
    const name = (nameInput.value || '').trim();  
    if (name.length < 2) {  
      showError(nameError, 'Please enter your full name (at least 2 characters).');  
      valid = false;  
    }  

    // Email: required, valid format  
    const email = (emailInput.value || '').trim();  
    if (!email) {  
      showError(emailError, 'Email is required.');  
      valid = false;  
    } else if (!isEmailValid(email)) {  
      showError(emailError, 'Please enter a valid email address.');  
      valid = false;  
    }  

    // Subject: required, min length 3  
    const subject = (subjectInput.value || '').trim();  
    if (subject.length < 3) {  
      showError(subjectError, 'Please enter a subject (at least 3 characters).');  
      valid = false;  
    }  

    // Message: required, min length 10  
    const message = (messageInput.value || '').trim();  
    if (message.length < 10) {  
      showError(msgError, 'Please enter a message (at least 10 characters).');  
      valid = false;  
    }  

    return valid;  
  }  

  // Optional: real-time validation feedback  
  nameInput.addEventListener('input', () => {  
    if (nameInput.value.trim().length >= 2) nameError.textContent = '';  
  });  
  emailInput.addEventListener('input', () => {  
    if (isEmailValid(emailInput.value.trim())) emailError.textContent = '';  
  });  
  subjectInput.addEventListener('input', () => {  
    if (subjectInput.value.trim().length >= 3) subjectError.textContent = '';  
  });  
  messageInput.addEventListener('input', () => {  
    if (messageInput.value.trim().length >= 10) msgError.textContent = '';  
  });  

  // Handle form submit  
  form.addEventListener('submit', function(e) {  
    e.preventDefault(); // prevent actual submission for client-side demo  

    if (validate()) {  
      // All fields are valid  
      congrats.textContent = 'Your Message has been sent, Thanks for reaching out  :).';  
      emailInput = ""
      subjectInput = ""
      messageInput = "";
      nameInput = "";
      // If you actually want to send via EmailJS
    }
  })
}
)



// Menu

const icons = document.querySelector(".icon");
const subNav = document.querySelector(".subnav");

icons.addEventListener("click", () => {
  icons.classList.toggle("active");
  subNav.classList.toggle("active");
})

document.querySelectorAll(".links").forEach( n => n.addEventListener("click", () => {
  icons.classList.remove("active");
  subNav.classList.remove("active");
}))

// mobile  navigation button
// const subMenu = document.querySelector("subnav");
// function myFunction(){
//   if(subMenu.style === "block"){
//     subMenu.style.display = "none";
//   }
//   else{
//     subMenu.style.display = "block";
//   }



//  class Car {
//   constructor(brand) {
//     this.carname = brand;
//   }
//   present()
//     {
//       console.log(`I have a ${this.carname}`)
//     }
  
//  }

//  class Model extends Car {
//   constructor(brand, mod) {
//    super(brand) ;

//    this.model = mod;
//   }

//   show(){
//     console.log(`${this.present()}, it is a ${this.model}`)
//   }
//  }
//  const myCar = new Model("Ford", "Mustang");
//  myCar.show()
// class person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   Introduce(){
//     console.log("Hi there!, My name is"+ " " + this.name + " " + "I am" + " " + this.age + " " + "years old")
//   }
// };

// class student extends  person   {
//   constructor(name, age, grade) {
//     super(name,age);

//     this.grade = grade;
//   }
//   study(){
//     console.log(`${this.Introduce()}, I am in ${this.grade}`)
//   }
// };

// class  Teacher extends person {
//   constructor(name, subject) {
//     super(name);

//     this.subject = subject;
//   }
//   Teacher(){
//       console.log(this.Introduce() + ", " + "I teach " + " " + this.subject)
//   }
// };

    // Simple dropdown toggle
    const contactBtn = document.getElementById('contact-btn');
    const dropdown = document.getElementById('d-menu');
    if (contactBtn && dropdown) {
      contactBtn.addEventListener('click', () => {
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
      });
      // Close when clicking outside
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.link5')) dropdown.style.display = 'none';
      });
    }


// const teacher = new Teacher("Loid", 34, "Mathematics")
// teacher.Teacher();

// const Student = new student("Anya", 15, "grade 9")
// Student.study();

// const random = new person("nightfall", 25)
// random.Introduce();

// class person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   Introduce(){
//     return("Hi there!, My name is"+ " " + this.name + " " + "I am" + " " + this.age + " " + "years old")
//   }
// };

// class student extends  person   {
//   constructor(name, age, grade) {
//     super(name,age);

//     this.grade = grade;
//   }
//   study(){
//    console.log(`${this.Introduce()}, I am in ${this.grade}`)
//   }
// };

// class  Teacher extends person {
//   constructor(name, age, subject) {
//     super(name, age);

//     this.subject = subject;
//   }
//   Teacher(){
//       console.log(this.Introduce() + ", " + "I teach " + " " + this.subject)
//   }
// };


// const teacher = new Teacher("Loid", 34, "Mathematics")
// teacher.Teacher();

// const Student = new student("Anya", 15, "grade 9")
// Student.study();


