// ##### primitiveDataTypes #####
let a = 'Vijay';
let b = 1;
let bInt = 1234567n;
let vijay = true;
let u;
let n = null;

// ###### nonPrimitiveDataTypes ######
let nArray = ["Vijay","Akash","Mustak",["Anu","Athcaya",["Anitha","Sakkulin"],"vidhya"],"deva"];
let obj = {
    name : "vijay m",
    id : 100,
    classs:
        {
            section : "e",
            dept : "ecs"
        },
        location : "Chennai"
    }
function taskDataTypes(){
    console.log("\n*** primitiveDataTypes ***");
    console.log("string:",a);
    console.log("number:",b);
    console.log("bigInt:",bInt)
    console.log("bollean:",vijay)
    console.log("undefined:",u)
    console.log("null:",n)
    console.log("\n --- nonPrimitivedataTypes ---");
    console.log("array:",nArray[3][1]);
    console.log("object:",obj.name);
    console.log("functionName:", taskDataTypes.name)
}
taskDataTypes()

// var n1= 1;
// var n1 = 2;
// let n2 = 1
// let n2 = 1