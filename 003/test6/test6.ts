function logTime(num: number): number {
	console.log(new Date());
	return num;
}

function logTime2(num: string): string {
	console.log(new Date().toString());
	return num;
}

//OR

function logTime3<T>(num: T): T {
	console.log(new Date());
	return num;
}

let lt1 = logTime(5);  //lt1 is number
let lt2 = logTime2("Test");  //lt2 is string
let lt3 = logTime3(10);  //lt3 is number
let lt3_2 = logTime3("Hello");  //lt3_2 is string

logTime3<number>(15);  //Explicitly specifying type parameter
logTime3<string>("Generics");  //Explicitly specifying type parameter

function logTime4<T>(num: T): T {
	if (typeof num === 'number') {
		console.log(new Date());
	} else if (typeof num === 'string') {
		console.log(new Date().toString());
	}
	return num;
}

interface MyInterface {
	transform: <T>(data: T) => T;  //Same type parameter T
}

interface MyInterfac2 {
	transform: <T, F>(data: T) => F;  //Different type parameters T and F
}

class MyGenClass<T> {
	value: T;

	constructor(value: T) {
		this.value = value;
	}
}

let mgc1 = new MyGenClass<number>(10);  //mgc1.value is number
let mgc2 = new MyGenClass<string>("Hello");  //mgc2.value is string

interface TimeStamp {
	timestamp: Date;
}

function logWithTimestamp<T extends TimeStamp>(obj: T): T {  //T must have timestamp property
	console.log(obj.timestamp);
	return obj;
}