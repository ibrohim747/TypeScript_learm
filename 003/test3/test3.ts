let c: 'test' = 'test';  //c = 'Another'; False

let actionType : 'start' | 'stop' | 'pause' = 'start';
actionType = 'pause';  //True
//actionType = 'end';  //False

function performAction(action: 'start' | 'stop' | 'pause') {
	switch(action) {
		case 'start':
			// Perform start action;
		case 'stop':
			// Perform stop action;
		case 'pause':
			return 'Action paused';
		default:
			return 'Unknown action';
	}
}

function performAction2(action: 'up' | 'down'): -1 | 1 | 'Unknown action' {
	switch(action) {
		case 'up':
			return 1;
		case 'down':
			return -1;
		default:
			return 'Unknown action';
	}
}

interface ComplexAction {
	s: 'start';
	t: 'stop';
	p: 'pause';
}

function executeAction(action: keyof ComplexAction): void {
	switch(action) {
		case 's':
			performAction('start');
		case 't':
			performAction('stop');
		case 'p':
			performAction('pause');
		default:
			return;
	}
}

interface ComplexAction2 {
	type: 'up' | 'down';
}	

function executeAction2(action: ComplexAction2): -1 | 1  {
	switch(action.type) {
		case 'up':
			return 1;
		case 'down':
			return -1;
	}
}