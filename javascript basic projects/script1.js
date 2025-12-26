

let num=[];
for(let i=1;i<=100;i++){

    if(i%3===0 && i%5==!0 ){
        num.push("fizz");
    }
    else if(i%5===0 && i%3!==0 ){
        num.push("buzz");

    }
    else if(i%3===0 && i%5===0){
        num.push("fizzbuzz");

    }
    else{
        num.push(i);
    }

}
console.log(num);



