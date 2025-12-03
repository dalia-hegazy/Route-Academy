
/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
     let value =init;
 return  {  
   
    
    increment : function (){
     
    
      init++
       return init
    },
   decrement : function(){

        init--
        return init
    },
   reset :function() {
      let value =init;
        return init
       }    };};
    let count =createCounter(7)
    console.log(count.increment())
    console.log(count.decrement())
    console.log(count.reset())




/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */