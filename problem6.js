/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

//write your code here
for(let i=1; i<=experience; i++){
    var startingSalary=((5*startingSalary)/100)+startingSalary;
}


console.log(startingSalary.toFixed(2));