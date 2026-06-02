//Lift mangement system
//requirements
//4 floor including ground g,1,2,3
// all lift stays in groud l1-g,l2-g,l3-g
//possible input 
// [g to 1(up),2(up),3(up),4(up)] 
// [1 to g(down),2(up),3(up),4(up)] 
// [2 to g(down),1(down),3(up),4(up)] 
// [3 to g(down),1(down),2(down),4(up)] 
// [4 to g(down),1(down),2(down),3(down)]

// type of input from_floor: 3 & up/down: up & to_floor : 5

const floor = [0, 1, 2, 3]
const lift = [{ "name": "L1", "position": 0 }, { "name": "L2", "position": 0 }, { "name": "L3", "position": 0 }];

function findNearestLift(from) {
    let minvalue = from > lift[0].position ? from - lift[0].position : lift[0].position - from;
    let bestlift = lift[0];
    lift.forEach(v => {
        let inminvalue = v.position > from ? v.position - from : from - v.position;
        if (inminvalue < minvalue) {
            minvalue = inminvalue;
            bestlift = v;
        }
    });
    return bestlift;
}
function movelist(slift, from, to) {
    let temppos = slift.position;
    let tempfrom = from;
    while (temppos != from) {
        if (temppos > from) {
            let nextfloor = temppos - 1;
            slift.position = nextfloor;
            console.log(slift.name, "moves", temppos, "to", nextfloor)
            temppos--;
        }
        else if (temppos < from) {
            let nextfloor = temppos + 1;
            slift.position = nextfloor;
            console.log(slift.name, "moves", temppos, "to", nextfloor)
            temppos++;
        }
    }
    while (tempfrom != to) {
        if (tempfrom > to) {
            let nextfloor = tempfrom - 1;
            slift.position = nextfloor;
            console.log(slift.name, "moves", tempfrom, "to", nextfloor)
            tempfrom--;
        }
        else if (tempfrom < to) {
            let nextfloor = tempfrom + 1;
            slift.position = nextfloor;
            console.log(slift.name, "moves", tempfrom, "to", nextfloor)
            tempfrom++;
        }
    }
}

function requestingLift(from, to) {
    let slift = findNearestLift(from);
    movelist(slift, from, to);
}
requestingLift(0, 3); // L1 moves 0 to 1, L1 moves 1 to 2, L1 moves 2 to 3, L1 reached 3
requestingLift(1, 4); // L2 moves 0 to 1, L1 moves 1 to 2, L1 moves 2 to 3, L1 moves 3 to 4, L2 reached 4
requestingLift(4, 0); // L2 moves 4 to 3, L1 moves 3 to 2, L1 moves 2 to 1, L1 moves 1 to 0, L2 reached 0
