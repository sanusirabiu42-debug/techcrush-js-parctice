// Q6 - Create a profile object and display it using a function
const myProfile = {
  name: "Rabiu",
  age: 20,
  country: "Ghana",
  hobby: "coding"
};

const displayProfile = (person) => {
  console.log(`My name is ${person.name}, I am ${person.age} years old, from ${person.country}, and I love ${person.hobby}.`);
};

displayProfile(myProfile);