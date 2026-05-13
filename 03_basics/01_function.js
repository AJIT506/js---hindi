function sayMyname(){
    console.log("h")
    console.log("i")
    console.log("t")
    console.log("e")
    console.log("s")
    console.log("h")

}

//  sayMyname()
  //  function addTwoNumber(number1, number2){
  //       console.log(number1 + number2)
  //  }
  //     addTwoNumber(5,8)
    
    

   function addTwoNumber(number1, number2){
       
     let result = number1 + number2
     return result
      return number1 + number2
}
  // const result = addTwoNumber(3,6)
  //  console.log("Result: ",result)

  function loginUserMessage(Username){
       if(Username === undefined){
         console.log("Please enter a Username");
         return

       }
         return `${Username} just logged in`
       
  }
    //  console.log(loginUserMessage("hitesh"))
    //  console.log(loginUserMessage())

     function calculateCartPrice(val1,val2,...num1){
         return num1
     }
       // console.log(calculateCartPrice(200,400,500,2000))

      const user = {

          Username: "hitesh",
          price: 99
      }

        function handleObject(anyobject){
            // console.log(`User is ${anyobject.Username} and price is ${anyobject.price}`)
        }
         // handleObject(user)
         handleObject({
            Username: "sam",
            price:399
         })

         const myNewArray = [200, 400, 100, 600]

         function returnsecondValue(getarray){
               return getarray[1]
         }
           console.log(returnsecondValue(myNewArray))
           console.log(returnsecondValue([200,400,500,1000]))




         





