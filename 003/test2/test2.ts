type Point = {
	x: number;
	y: number;
};

function print(point: Point): void {
}


interface IPoint {
	x: number;
	y: number;
};

interface I3DPoint extends IPoint {
	z: number;
}

interface Test {
	a: string;
}

interface ITest {  //extends ITest
	b: number;
}

//interface ITest {
//	a: string;
//	b: number;
//}

type TTest = {
	a: string;
};

//type TTest = {  //Error: Duplicate identifier 'TTest'.
//	b: number;
//};


type ID = number | string;


interface IUser {
	userId: number;
	id: number;
	title: string;
	info : IUserInfo;
	tags: ITags[];
}

interface IUserInfo {
	desc: string;
	isActive: boolean;
};

interface ITags {
	name: string;
	value: number;
}