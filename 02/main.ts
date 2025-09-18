class Person {
  // name:string;
  // age:number;

  //instead of mentioning the fields twice we can use shorthand
  //directly mention the field names with the modifer:(public,private,protected)
  constructor(public name: string, public age: number) {
    // this.name = name
    // this.age = age
  }

  greet(): void {
    console.log(`Name: ${this.name} Age: ${this.age}`)
  }
}

const p1 = new Person("liju", 22)
console.log(p1)
p1.greet()

class UserConfig {
  public name: string;//anywhere
  private id: string; //just this class, childs cant access it
  protected secret: string;//classes + subclasses

  constructor(name: string, id: string, secret: string) {
    this.name = name
    this.id = id
    this.secret = secret
  }

  public printUserConfig() {
    console.log(`name: ${this.name} id: ${this.id} secret: ${this.secret}`)
  }

}

class DeviceInfo extends UserConfig {
  private ip: string;
  private model: string;

  constructor(name: string, id: string, secret: string, ip: string, model: string) {
    super(name, id, secret)
    this.ip = ip
    this.model = model
  }

  //cant access the id:${this.id} here, parent class made it private
  public printDeviceUserConfig() {
    console.log(`name: ${this.name}  secret: ${this.secret} ip: ${this.ip} model: ${this.model}`)
  }
}

const DeviceUserConfig = new DeviceInfo("liju","101","Qwerty@123","8.8.8.8","fedora")

DeviceUserConfig.printUserConfig()
DeviceUserConfig.printDeviceUserConfig()


//can access it directly without creating an object using new, use it for grouping util methods
class MathUtil{
  static pi:number = 3.14

  static CircleArea(radius:number):number{
    return 2*MathUtil.pi*radius
  }
}

console.log("area of circle: ",MathUtil.CircleArea(20))


class Sample {
  readonly version: string = "1.0"
  constructor(readonly id: number) {}
}

const c = new Sample(101)
console.log(c.version)
// c.version = "2.0" // error
