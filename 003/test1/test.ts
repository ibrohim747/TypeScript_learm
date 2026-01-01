const a: number = 5;
//a = 10; True
//a = "Test"; False
const b: string = "Hello, World!";

const d: string[] = ["TypeScript", "is", "awesome!"];

function greet(name: string): string {
	return `Hello, ${name}!`;
}

console.log(greet(b));

let e: any = 42;
e = "Now I'm a string!";  //True
e = true;  //True

function test1(a: string) : number | string {  //return type can be number or string
	return '';
}

const test2 = (x: number): number => {
	return x * 2;
}

function countCoordinates(point: { x: number; y: number }): number {
	return point.x + point.y;
}

function countCoordinatesOptional(point: { x: number; y?: number }): number {  //y is optional
	return point.x + (point.y ?? 0);
}

function printStr(id: number | string): void {
	if (typeof id === 'number') {
		console.log(`ID is a number: ${id}`);
	}else if (typeof id === 'string') {
		console.log(`ID is a string: ${id}`);
	}
}


const x: unknown = "Could be anything";
let y: undefined = undefined;
let z: null = null;