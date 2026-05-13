// primitive -> call by value

// 7 type : string , Number,Boolean,null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isloggedIn = false
const outsideTemp = null

let userEmail

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId)

const bigNumber = 56743892929292929n
 




// Reference(nom primitive)

// Array, Objects, functions

const heros = ["shaktiman","naagraj", "doga"]
let myObj = {
     name : "hitesh",
     age : 222,

}

   const myFunction = function(){
        console.log("Hello world")
   }
     // console.log( typeof myObj)

     /// ******************************************  //

     // stack(priitive) , heap(Non-Primitive)

     let myYoutubename  = "ajit"

     let anothername = myYoutubename
     anothername    = "chaiaurcode"

      console.log(myYoutubename)
      console.log(anothername)

     let userone = {
          email : "user@google.com",
          upi : "user@bl"

     }

       let usertwo = userone
       usertwo.email = "hitesh@google.com"

       console.log(userone.email)
       console.log(usertwo.email)








