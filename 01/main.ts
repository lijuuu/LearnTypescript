//type annotation is just like how we explicity mention type of the varaible we r using:
let variableName: string = "Hello";

//some of the basic types are:
// string
let stringVariable: string = "World"
// number
let numberVariable: number = 101
// boolean
let booleanVariable: boolean = true
// null
let nullVariable: null = null
// undefined
let undefinedVariable: undefined = undefined

// symbol
//can be used to hide the property while doing enumeration,
//but accessible if we r aware of the uniqueKey used;

//for example, if we use symbolVariable in an objectkey the value can be only accessible by
//sampleObj[symbolVariable] not via sampleObj.symbolVariable
let symbolVariable = Symbol("hiddenFromPublic")
let sampleObj = {
  name: "liju",
  age: 23,
  [symbolVariable]: "secret"
}
console.log(sampleObj[symbolVariable])

// bigint
let id: bigint = 90071992547401n;

//any
let anything: any = "something random"

//unknown: it forces typecheck before usage
let unknownVariable: unknown = "something unknown"
//while we use methods while the type is unknown it causes compile-time error
//console.log(unknownVariable.toUpperCase()) //causes error
//inorder to avoid that we need to do typecheck before using the method
if (typeof unknownVariable == "string") {
  console.log(unknownVariable.toUpperCase()) //outputs SOMETHINGUNKNOWN
}

//void
function printMessage(msg: string): void { //the fn still works without void tho, but it forces no return
  console.log("printing message : ", msg)
}

printMessage("Heyy!!!")

//never
function somethingBad(err: string): never { //never returns the function, eg: throws error or stay in loop
  throw new Error(err) //if i comment this line it allows the function to exit(return) which causes compile error
}

// somethingBad("triggering error") 

//arrays
let numbers1: number[] = [0, 1, 2, 3, 4, 5] //or
let number2: Array<number> = [6, 7, 8, 9, 10]

//tuples - similar to object but not an object
let User: [name: string, age: number] = ["liju", 23]//values cant be accessed via User.name instead we use array indexes

//object
let Person1: { name: string, age: number } = {
  name: "liju",
  age: 23
}

//function
function add(num1: number, num2: number): number {
  return num1 + num2
}

//optional via ?
let Person2: { name: string, age: number, location?: string } = {
  name: "liju",
  age: 23,
  //not choosing to pass value to location field (optional)
}

//readonly
let config: { readonly id: number, ip: string, port: number } = {
  id: 101,
  ip: "8.8.8.8",
  port: 8080
}
//config.id = 102 //this causes compile error, we cant write on the property after initialiation, no re-assignment

//type alias
type Config = { id: number, ip: string, port: number }
let serverConfig: Config = {
  id: 101,
  ip: "8.8.8.8",
  port: 8080
}

//union types - any one the type mentioned
let result: string | number = "ok";
result = 200;

//intersection types - intersect both of the types
type typeA = { a: string }
type typeB = { b: string }
let intersectObj: typeA & typeB = {
  a: "amazon",
  b: "balenciaga"
}

//literal types - hardcoded values(enforces type and value level enforcement)
type Direction = "up" | "down" | "left" | "right"
let dir: Direction = "up"
// dir = "fly" //fly is not present in the type declaration

//enums
enum Status {
  Pending, //0
  Shipped, //1
  Delivered//2
}
let sts: Status = Status.Pending //sts holds value 0

//generics
function wrap<T>(value: T): string {
  let typ = typeof value
  let msg: string = `value : ${value} type : ${typ}`
  return msg
}

console.log(wrap(101))

//type assertion
let something: unknown = "something"
let strLen: number = (typeof something == "string") ? something.length : 0
console.log(`length of ${something} is ${strLen}`)


//annotation while destructuring
let { x, y }: { x: number, y: number } = { x: 1, y: 2 }

//function expression
const multiply: (a: number, b: number) => number = (a, b) => a * b;