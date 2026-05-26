# Vehicle Parking System

Simple console-based Vehicle Parking System built using JavaScript and Node.js with JSON file storage.

---

# Features

* Vehicle Entry
* Vehicle Exit
* Slot Allocation
* Ticket Generation
* Parking Charge Calculation
* Persistent JSON Storage
* OOP-based Design

---

# Tech Used

* JavaScript
* Node.js
* JSON File Database

---

# Project Structure

```text id="yq9mn8"
project/
 ├── index.js
 ├── db.json
```

---

# Run Project

Install Node.js.

Run:

```bash id="gdgx9g"
node index.js
```

---

# Console Flow

## Entry

```text id="eqngz2"
Choose Option (1-Entry, 2-Exit): 1

Enter Vehicle Number: TN01AB0002

Select Vehicle Type
1 - CAR
2 - BIKE
3 - TRUCK

Choose Option: 1

Vehicle Entered
TN01AB0002 CAR

Vehicle Added. ticket 3
```

---

## Exit

```text id="crr9xv"
Choose Option (1-Entry, 2-Exit): 2

Enter Ticket Id: 3

Vehicle Exit
Ticket: 3

Charges for ticket 3 is 50
```

---

# Parking Flow

## Entry Process

```text id="5f80kc"
Create Vehicle
→ Find Free Slot
→ Occupy Slot
→ Create Ticket
→ Save Data
```

---

## Exit Process

```text id="x7u5w1"
Find Ticket
→ Release Slot
→ Calculate Charges
→ Update Ticket
→ Save Data
```

---

# Data Storage

Data stored in `db.json`

Contains:

* Vehicles
* Slots
* Tickets
* Auto Increment IDs

---

# Concepts Used

* OOP Classes
* File Handling
* JSON Storage
* Array Operations
* Ticket Lifecycle
* Slot Management

---

# Future Improvements

* Multiple Floors
* Dynamic Pricing
* Admin Dashboard
* Database Integration
* REST API
* Microservices Architecture
* Event-driven Notifications
