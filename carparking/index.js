// vehicle parking system

class Vehicle {
  constructor(id, type, number) {
    this.id = id;
    this.type = type;
    this.number = number;
  }
}

class Slot {
  constructor(id, type, isoccupied) {
    this.id = id;
    this.type = type;
    this.isoccupied = isoccupied;
  }
}

class Ticket {
  constructor(id, number, starttime, endtime, slotid, charges) {
    this.id = id;
    this.number = number;
    this.starttime = starttime;
    this.endtime = endtime;
    this.slotid = slotid;
    this.charges = charges;
  }
}

const allowedTypes = ["CAR", "BIKE", "TRUCK"];

const fs = require("fs");

const DB_FILE = "./db.json";

// Read JSON
function readData() {
  const data = fs.readFileSync(DB_FILE, "utf8");
  return JSON.parse(data);
}

// Write JSON
function writeData(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}



// Add vehicle
function entryVehicle(newvehicle) {
  const db = readData();

  const car = new Vehicle(
    db.nextvehicleid++,
    newvehicle.type,
    newvehicle.number
  );
  db.vehicles.push(car);
  const freeSlot = db.slots.find(
    slot =>
      slot.type === newvehicle.type &&
      slot.isoccupied === false
  );
  if (!freeSlot) {
    console.log("No Free Slot");
    return;
  }
  freeSlot.isoccupied = true;
  const newticket = new Ticket(
    db.nextticketid++,
    newvehicle.number,
    new Date(),
    null,
    freeSlot.id,
    0
  );
  db.tickets.push(newticket)

  writeData(db);

  console.log("Vehicle Added. ticket", newticket.id);
}
function exitVehicle(ticketid) {

  const db = readData();

  const findticket = db.tickets.find(
    ticket =>
      ticket.id === parseInt(ticketid)
  );
  if (!findticket) {
    console.log("Ticket Not Found");
    return;
  }

  if (findticket.endtime) {
    console.log("Vehicle Already Exited");
    return;
  }
  // Find slot
  const slot = db.slots.find(
    s => s.id === findticket.slotid
  );

  // Release slot
  if (slot) {
    slot.isoccupied = false;
  }
  // Exit time
  const exitTime = new Date();

  // Calculate hours
  const entryTime = new Date(findticket.starttime);

  const hours = Math.ceil(
    (exitTime - entryTime) / (1000 * 60 * 60)
  );

  // Charge calculation
  const amount = hours * 50;

  // Update ticket
  findticket.endtime = exitTime;
  findticket.charges = amount;

  writeData(db);

  console.log("Charges for ticket", ticketid, "is", amount);
  return amount;

}

// Example
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question(
  "Choose Option (1-Entry, 2-Exit): ",
  (option) => {

    // ENTRY
    if (option === "1") {

      rl.question(
        "Enter Vehicle Number: ",
        (number) => {
          console.log("Select Vehicle Type");
          console.log("1 - CAR");
          console.log("2 - BIKE");
          console.log("3 - TRUCK");
          rl.question("Choose Option: ", (option) => {
              let type = "";

              switch (option) {
                case "1":
                  type = "CAR";
                  break;

                case "2":
                  type = "BIKE";
                  break;

                case "3":
                  type = "TRUCK";
                  break;

                default:
                  console.log("Invalid Vehicle Type");
                  rl.close();
                  return;
              }

              console.log("Vehicle Entered");
              console.log(number, type);
              if (!allowedTypes.includes(type)) {
                console.log("Invalid Vehicle Type");
                return;
              }
              entryVehicle({
                number: number,
                type: type
              })
              rl.close();
            }
          );
        }
      );
    }

    // EXIT
    else if (option === "2") {

      rl.question(
        "Enter Ticket Id: ",
        (ticketId) => {



          console.log("Vehicle Exit");
          console.log("Ticket:", ticketId);

          exitVehicle(ticketId)
          rl.close();
        }
      );
    }

    else {
      console.log("Invalid Option");
      rl.close();
    }
  }
);