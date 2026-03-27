let myPromise = new Promise ((resolve , reject)=> {
    let success = true;
    if (success){
        resolve("Promise is resolved");
    } else {
        reject("Promise is rejected");
    }
});

myPromise.then(result => console.log(result))
.catch(error => console.log(error));

//async await method
async function myAsyncFunction(){
    try{
        let result = await myPromise;
        console.log(result);
    } catch (error){
        console.log(error); 

    }
}

myAsyncFunction();

async function getUsers() {
  let res = await fetch("https://jsonplaceholder.typicode.com/users");
  let users = await res.json();

  users.forEach(user => {
    let p = document.createElement("p");
    p.innerText = user.name;
    document.body.appendChild(p);
  });
}

getUsers();