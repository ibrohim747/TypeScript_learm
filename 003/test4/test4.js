"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right"; // 3
})(Direction || (Direction = {}));
var Direction2;
(function (Direction2) {
    Direction2[Direction2["Up"] = 0] = "Up";
    Direction2[Direction2["Down"] = 1] = "Down";
    Direction2[Direction2["Left"] = 2] = "Left";
    Direction2[Direction2["Right"] = 3] = "Right"; // 5
})(Direction2 || (Direction2 = {}));
var Direction3;
(function (Direction3) {
    Direction3["Up"] = "UP";
    Direction3["Down"] = "DOWN";
    Direction3["Left"] = "LEFT";
    Direction3["Right"] = "RIGHT";
})(Direction3 || (Direction3 = {}));
var Decigion;
(function (Decigion) {
    Decigion[Decigion["Yes"] = 1] = "Yes";
    Decigion["No"] = "No";
})(Decigion || (Decigion = {}));
function calcEnum() {
    return 2;
}
var Direction4;
(function (Direction4) {
    Direction4[Direction4["Up"] = calcEnum()] = "Up";
    Direction4["Down"] = "DOWN";
    Direction4[Direction4["Left"] = 4] = "Left";
    Direction4["Right"] = "RIGHT";
})(Direction4 || (Direction4 = {}));
function runEnum(obj) {
}
runEnum(Direction3); //True
var Direction5;
(function (Direction5) {
    Direction5[Direction5["Up"] = 1] = "Up";
    Direction5[Direction5["Down"] = 2] = "Down";
})(Direction5 || (Direction5 = {}));
let c = Direction5.Up; //1
let f = Direction5.Down; //2
//# sourceMappingURL=test4.js.map