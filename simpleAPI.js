console.log("OK")

const endpoint = "https://reqres.in/api/users"

// console.log(fetch(endpoint))

//GET


//=====FETCH=====
fetch(endpoint,{
    headers:{
        "x-api-key": "reqres-free-v1"
    },
})
  .then((result) => result.json()) 
  .then(({ data })=> console.log(data))



//=====ASYNC - AWAIT=====
async function hitAPI() {
    const api = await fetch(endpoint)
    const { data }= await api.json()
    console.log(data)
    
}

hitAPI()


// POST

fetch(endpoint, {
    method: "POST",
    headers:{
        "Content-Type": "application/json", 
        "x-api-key": "reqres-free-v1"
    },
    body: JSON.stringify({
        email:"azpd@gmail.com",
        firstname: "hahihu",
    }),
})
  .then((result) => result.json()) 
  .then((data)=> console.log(data))






















































