enum Direction {  // Numeric enum with default starting value
	Up,    // 0
	Down,  // 1
	Left,  // 2
	Right  // 3
}

enum Direction2 {  // Numeric enum with custom starting value
	Up,    // 2  Starts from 2
	Down,  // 3
	Left,  // 4
	Right  // 5
}

enum Direction3 {  // String enum
	Up = "UP",
	Down = "DOWN",
	Left = "LEFT",
	Right = "RIGHT"
}

enum Decigion {  // Mixed enum
	Yes = 1,
	No = 'No'
}

function calcEnum() {
	return 2;
}

enum Direction4 {  // Heterogeneous enum
	Up = calcEnum(),    // 2
	Down = "DOWN",
	Left = 4,
	Right = "RIGHT"
}

function runEnum(obj: {Up: string}): void {

}

runEnum(Direction3);  //True

const enum Direction5 {  // Const enum
	Up = 1,
	Down,
}

let c = Direction5.Up;  //1
let f = Direction5.Down;  //2