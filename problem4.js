/** Problem 04 - (Delete / Store) */
var fileName= "slipdf.txt";
//write your code here
var toCheck=fileName.split(".").pop();
var toCheck1=fileName.split("",1);



if(toCheck.includes('docx')){
   console.log('Store');
}
 else if(toCheck==='pdf'){
     console.log('Store');
 }
 else if(toCheck1=='#'){
     console.log('Store');
 }
else{
  console.log('Delete');
}
