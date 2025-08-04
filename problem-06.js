/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
for (let year = 1; year <= experience; year++) {
startingSalary = startingSalary + (startingSalary * 0.05);

}

console.log(startingSalary.toFixed(2));