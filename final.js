                    /** Problem -01 ( Divide the Asset ) */
                    var area = 2060;
                    //write your code here
                    var dividedArea = area / 2;
                    if( area > 0 && area <= 10**9){
                    console.log("Rahim and Karim will get land per person :", dividedArea);
                    }
                    else{
                    console.log("They have no land left.");
                    }


                    /** Problem -02 ( Cycle or Laptop ) */
                    var money = 10000;
                    //write your code here
                    if(money >= 25000){
                        console.log("Laptop");
                    }
                    else if(money >= 10000){
                        console.log("Cycle");
                    }
                    else{
                        console.log("Chocolate");
                    }



                    /** Problem -03 ( Medicine Planner ) */
                    var lastDay = 11 ;
                    //write your code here
                        if(lastDay > 3 && lastDay <= 30){
                            for (var day = 1; day <= lastDay; day++) {
                                if(day % 3 === 0){
                                    console.log(day + " " + "-" + " medecine");
                                }
                                else{
                                    console.log(day + " " + "-" + " rest")
                                }
                            }
                            
                        }




                        /** Problem 04 - (Delete / Store) */
                    var fileName= "#pdfData.jpg";
                    //write your code here

                    if(fileName.startsWith('#') || fileName.endsWith('.pdf') || fileName.endsWith('.docx')){
                        console.log("Store");
                    }
                    else{
                        console.log('Delete');
                    }



                /** Problem 05 - ( PH Email Generator )  */
                  var student = { name: "jhankar" , roll: 1014 ,department: "cse" };
                //write your code here

                 const values = student.name+student.roll+"."+student.department+"@ph.ac.bd";
                 console.log(values);
                 


                 /** Problem 06 :  (Current Salary )  */
                 var experience = 30;
                 var startingSalary = 45000;
                 //write your code here
                for (let year = 1; year <= experience; year++) {
                startingSalary = startingSalary + (startingSalary * 0.05);

                }

                console.log(startingSalary.toFixed(2));
                        
