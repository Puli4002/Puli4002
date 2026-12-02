let Even=[]
let sum_even=0
let odd=[]
let sum_odd=0
let number=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,31,22,42,13,55,22,46,34,323,64,77,886,4441]
function findmax(number){
    for (let i=0;i<number.length;i++){
        if (number[i]%2==0){
            Even.push(number[i]);
            sum_even+=number[i]

        } else {
            odd.push(number[i]);
            sum_odd+=number[i];
        }
    }
}
findmax(number)
console.log("TotalNumber's:-",number.length)
console.log("EvenNumber's:-",Even)
console.log("OddNumber's:-",odd)
console.log("Sum of Even Numbers:-",sum_even)
console.log("Sum of Odd Numbers:-",sum_odd)
console.log("Largest Number:-",number.slice().sort((a,b)=>a-b)[number.length-1])
console.log("Smallest Number:-",number.slice().sort((a,b)=>a-b)[0])