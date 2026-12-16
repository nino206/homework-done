function number(m,n){
    if(m>n){
        return(m)
    }
    else if (n>m){
        return(n)
    }
    else  {
        return(0)
    }
}

console.log(number (7,5))
console.log(number (5,8))
console.log(number (5,5))

//
function sum(m,n){
return (m+n)
}
const N=sum(6,8)
console.log (N)

//
function printfullname (){
    console.log("Nino Mumladze");
}
printfullname();
//
function fullname(firstname,lastname){
    return(firstname+" " +lastname);
}
console.log (fullname("ნინო","მუმლაძე"))

//

function square(n){
let total=1
for (let i=1;i<=n;i++) 
   total=total*i;

return (total)
}
 console.log(square(12))

 //
 let student={
    firstName:"Nino",
    lastName:"Mumladze",
    age:38,
    scores:[4,7,5,3,2],
    
    fullName:function(){
        return this.firstName+" "+this.lastName
    }
 }
 console.log (student.fullName()+" "+ student.age)
 //
 function totalscores(scores){
    let sum=0
    for(const element of scores){
        sum=sum+element}

    return sum}

    
   console.log(totalscores(student.scores))
//
   console.log(student.firstName )
   console.log(student.age)