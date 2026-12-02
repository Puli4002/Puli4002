store=[]
function remove_duplicate(arr){
    for (let i=0;i<arr.length;i++){
        if (store.includes(arr[i])) {
            continue;
        } else {
            store.push(arr[i]);
        }
    }
    return store;
}
remove_duplicate([1,2,3,2,4,2,5,3,6,4,9,8,7,5,7,1,8,4,10])
console.log(store.sort((a,b)=>b-a))