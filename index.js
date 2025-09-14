let personJson=`{
"name": "Venkat",
"city":"Bangalore"

}`;
let obj=JSON.parse(personJson);
// console.log(obj)

for(let key in obj){
    console.log(key,"::",obj[key])
}