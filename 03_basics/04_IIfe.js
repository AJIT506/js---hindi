// immediateely invoked function expression (IIfe)

(function chai(){  // named IIfe
     console.log('DB connected')
})(); 

 ( (name) => {
       console.log(`DB CONNected two ${name}`);
      
} ) (`hitesh`)