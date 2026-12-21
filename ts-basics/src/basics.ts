// export {} makes this file a module, so await can be used at the top level
export {};

// #region vars
// const = can't be reassigned (like final)
const shopName: string = 'QAMadeEasy Shop';
// let = can change. TypeScript works out that this is a number
let itemCount = 3;
const TAX = 0.18;
const loggedIn: boolean = true;
console.log(`${shopName} has ${itemCount} items in the cart`);
// #endregion

// #region loop
const browsers: string[] = ['chromium', 'firefox', 'webkit'];
// for...of is Java's for-each loop
for (const browser of browsers) {
  console.log(`Run on ${browser}`);
}
// #endregion

// #region method
function addTax(price: number, rate: number): number {
  return price + price * rate;
}
// arrow function, with a default value for rate
const addTaxArrow = (price: number, rate = 0.18): number =>
  price + price * rate;
// #endregion
console.log(addTax(1000, TAX));
console.log(addTaxArrow(1000));

// #region class
class Product {
  constructor(
    private readonly name: string,
    private readonly price: number,
  ) {}
  label(): string {
    return `${this.name} costs Rs ${this.price}`;
  }
}
// #endregion
console.log(new Product('Aero Wireless Mouse', 1499).label());
console.log(`Logged in: ${loggedIn}`);

// #region object
interface User {                 // the shape of an object, checked by TypeScript
  email: string;
  password: string;
  role?: string;                 // ? = optional
}
const customer: User = {
  email: 'customer@qamadeeasy.shop',
  password: 'Customer@123',
};
console.log(customer.email, customer.role ?? 'no role given');
// #endregion

// #region equals
const fromPage: unknown = '5';     // text read from a page is a string
console.log(fromPage == 5);        // true: == converts the types first
console.log(fromPage === 5);       // false: === checks type and value
// #endregion

// #region async
function delay(ms: number): Promise<string> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(`done after ${ms} ms`), ms));
}
async function demo(): Promise<void> {
  // without await: you get a Promise (work started, no result yet)
  const notAwaited = delay(100);
  console.log('Without await:', notAwaited instanceof Promise ? 'a Promise' : '');
  // with await: pause here until the result is ready
  const result = await delay(100);
  console.log('With await:', result);
}
await demo();
// #endregion
