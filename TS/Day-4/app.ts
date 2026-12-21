//! DataTypes in TS--

// var userName:string = "Shubham Singh"
// var age:number= 30;
// var male:boolean = true;

//! Categories of data types--
// 1. Primitive Types
// 2. Object Types
// 3. Special Types
// 4. Advanced Types
// 5. Functions Types

//! 1. Primitive Types - It is in-build data types in TS - number, string, boolean, null, undefined, bigint, symbol

//--number--
// var num:number = 10;
// var num:number = 10.10;

//--Symbol--
// const sym1 = Symbol();
// const sym2 = Symbol('description');
// const sym3 = Symbol('description');
// console.log(sym1 === sym2); //false
// console.log(sym2 === sym3); //false

//! 2. Object Types-- A collection of elements of the same types,
// let numbers:number[] = [1,2,3,4];
// var numArray:number[] = [10, 20, 30]
// let names: Array<string> = ["Anil", "Sidhu"];

//! A fixed length array with different types--
// let person: [string , number]  = ["Shubham", 25];

//! Object ({}) - A key-value pair collection.
// let user: {name:string; age: number} = {name: "Shubham", age:25};

//! 3. Special Types-- These are unique to TypeScript-- any, unknown, void, never.

//!Any(any) - Can hold any values
// let data: any = 40;
// data = "Now a string";
// var y:any = true
// console.log(typeof data);
// console.log(y);

//! Unknown(unknown)- Similer to any, but requires types checking before use.
// let input: unknown = "Hello";
// if (typeof input === "string"){
//     console.log(input.toUpperCase());
    
// }

//! Void(void)- Used for functions that do not return a value.
// function logMessage(): void {
//     console.log("This funtion returns nothing");
// };

//! Never(never)- Used for functions that never return (throwing errors or infinite loops).

// function throwError(): never{ 
// throw new Error("Something  went wrong");
// }

//! 4. Advanced Types-- These are used to for more complex scenarios.
//! a)- Union Types (T | U) - A variable con hold multiple types.
// let value: string | number;
// value = "Hello";
// value = 100;

//! b)- Intersection Types (T & U) - Combines multiple types.
// type Employee = {name: string};
// type Manager = {department: string};
// type TeamLead = Employee & Manager;

// let lead: TeamLead = {name : "Shubham", department:"Engineering"}
// console.log(lead);

//! c)- Type Alias (type)- Defines custom types.
// type ID = string | number;
// let userId: ID = "user123";
// console.log(userId);

//! d)- Enum (enum) - Defines named constants.
// enum Role {
//     Admin,
//     User,
//     Guest,
// }
// let userRole: Role = Role.Admin;
// console.log(userRole);

//! e)- Literal Types- Restricts a value to specific set ,
// let direction: "up" | "down";
// direction = "up"; 
// direction = "left"; 


//! 5. Functions Types-- Defines the types of a function,
// let add:(x:number, y:number) => number;
// add = (x, y) => x+y;
// console.log(add(20, 3));
