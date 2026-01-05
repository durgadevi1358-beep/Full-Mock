
// const employees=[{
//     Id:   1,
//     Name:"Alice",
//     Dept:"Engineer",
//     Salary:70000,
// },
// {
//     Id:   2,
//     Name:"Bob",
//     Dept:"SDE",
//   Salary:80000,
// },
// {
//     Id:  3,
//     Name:"John",
//     Dept:"HR",
//   Salary:150000,
// }]


function employee(Id,Name,Dept,Salary){
    this.Id=Id;
    this.Name=Name;
    this.Dept=Dept;
    this.Salary=Salary;

}

const EmployeeList={}

function addEmployee(Id,Name,Dept,Salary){
   const Employee=new employee(Id,Name,Dept,Salary)
     EmployeeList[Id]=Employee
    console.log(`Employee With Id ${Id} Added`) 
}

function allEmployees(){

    const employees=Object.values(EmployeeList);
    console.log("List of employees");

    employees.forEach((emp)=>{
        console.log(`Name: ${emp.Name} Dept: ${emp.Dept} Salary: ${emp.Salary}`);
        
    })
    
}

function insideEmp(Id){
    if(EmployeeList[Id]){
        return Object.entries(EmployeeList[Id])
    }

    return "Employee with ID " + Id + "is not found"
}


function updateEmployee(Id, updateDetails){

    if(EmployeeList[Id]){
        return Object.assign(EmployeeList[Id],updateDetails)
    }
    return "Employee with ID " + Id + "is not found"
}

function freezeEmployee(Id){

    if(EmployeeList[Id]){
         Object.freeze(EmployeeList[Id])
         console.log("Employee Data Freezed");
         
    }
    return "Employee with ID " + Id + "is not found"
}

function sealEmployee(Id){

    if(EmployeeList[Id]){
         Object.seal(EmployeeList[Id]);
        console.log("Employee Data sealed");
    }
    return "Employee with ID " + Id + "is not found"
}

addEmployee( 1,"Alice","Engineer",70000)
addEmployee(  2,"Bob","SDE",80000,)
addEmployee( 3,"John","HR",150000)

allEmployees()
 console.log(  insideEmp(2));

updateEmployee(3,({Name:"durga",Dept:"SDE"}))

console.log(EmployeeList);

freezeEmployee(3)
sealEmployee(2)