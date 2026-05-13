// singleton

// object literal
 const mySym = Symbol("key")
const jsuser = {
    name: "Hitesh",
    "full name": "ajit kumar",
    [mySym]:"mykey1",
    age:18,
    location: "jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false
    
} 
   //   console.log(jsuser.email)
   //   console.log(jsuser["email"])
   //   console.log(jsuser["full name"])
   //   console.log(jsuser["age"])

   

  jsuser.email = "hitesh@chatgpt.com"
 // Object.freeze(jsuser)
  jsuser.email = "hitesh@microsoft.com"
  // console.log(jsuser)

 jsuser.greeting = function(){
    console.log("Hello js user")
 }
   jsuser.greetingtwo = function(){
      console.log(`Hello js user, ${this.name}`);
   }

      console.log(jsuser.greeting())
      console.log(jsuser.greetingtwo())