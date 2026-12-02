let num = 9;
let org = num;
let sum =0
while(num>0){
    let dig=num%10;
    sum+=dig**3;
    num=Math.floor(num/10);
}
if(sum===org){
    console.log(org+" is an Armstrong Number");
}
else{
    console.log(org+" Is not an Armstrong Number");
}
