function get_Even_Number(arr){
    let Even_Number=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2==0){
            Even_Number.push(arr[i]);
        }
        else{
            continue;
        }
    }
    return Even_Number.sort((a,b)=>b-a);
}
console.log(get_Even_Number([]));