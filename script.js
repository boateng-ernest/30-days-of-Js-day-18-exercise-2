// 30 days of Js - day 18,exercise 2

// Q1
const catsAPI = 'https://api.thecatapi.com/v1/breeds'
fetch(catsAPI) .then ((response) =>{
  response.json().then((data) =>{
    console.log(data);
  });
});