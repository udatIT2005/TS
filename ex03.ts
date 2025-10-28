const number: number[] = [1, 2, 3, 45, 6];
console.log(number);
type NUmbers = number[];
const tuple: [number, string, boolean] = [1, "hello", true];

interface User {
  id: number;
  email: string;
  fullName: string;
  password: string;
}
interface Admin extends User {
  level: number;
}

interface Teacher extends User {
  major: string;
  classList: string[];
}
