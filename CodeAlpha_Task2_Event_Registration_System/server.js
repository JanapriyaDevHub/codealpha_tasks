const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
let events = [];
app.get("/", (req, res) => {
    res.send("Event Registration System API 🚀");
});
app.post("/register", (req, res) => {
    const { name, email, eventId } = req.body;

    const event = events.find(e => e.id == eventId);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }
    const alreadyRegistered = event.registeredUsers.find(u => u.email === email);
    if (alreadyRegistered) {
        return res.json({ message: "Already registered" });
    }
    const user = {
        name,
        email
    };

    if (event.registeredUsers.length >= event.capacity) {
    return res.json({ message: "Event is full" });
    }
    event.registeredUsers.push(user);

    res.json({
        message: "Registration successful",
        event
    });
});
app.get("/events", (req, res) => {
    res.json(events);
});
app.get("/test-create", (req, res) => {
    const newEvent = {
        id: events.length + 1,
        name: "Tech Workshop",
        date: "10 June 2026",
        location: "Chennai",
        capacity: 50,
        registeredUsers: [] 
    };
    events.push(newEvent);
    res.json({
        message: "Event created successfully",
        event: newEvent
    });
});
app.get("/dashboard", (req, res) => {
    const totalEvents = events.length;

    let totalUsers = 0;
    let totalCapacity = 0;

    events.forEach(event => {
        totalUsers += event.registeredUsers.length;
        totalCapacity += event.capacity;
    });

    const availableSlots = totalCapacity - totalUsers;

    res.json({
        totalEvents,
        totalUsers,
        availableSlots
    });
});
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});