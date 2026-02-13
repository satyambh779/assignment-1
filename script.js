// ==============================
// TARGET ELEMENTS
// ==============================
const eventForm = document.getElementById("eventForm");
const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventCategory = document.getElementById("eventCategory");
const eventDescription = document.getElementById("eventDescription");

const clearAllBtn = document.getElementById("clearAllBtn");
const addSampleBtn = document.getElementById("addSampleBtn");
const eventContainer = document.getElementById("eventContainer");


// ==============================
// SAMPLE EVENTS
// ==============================
const sampleEvents = [
    {
        title: "Web Development Bootcamp",
        date: "2026-06-04",
        category: "Workshop",
        description: "Learn HTML, CSS and JavaScript basics."
    },
    {
        title: "Tech Conference 2026",
        date: "2026-07-10",
        category: "Conference",
        description: "Future trends in AI and Web Technologies."
    }
];


// ==============================
// CREATE EVENT CARD
// ==============================
function createEventCard(data) {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
        <button class="delete-btn">×</button>
        <h3>${data.title}</h3>
        <div><strong>Date:</strong> ${data.date}</div>
        <div><strong>Category:</strong> ${data.category}</div>
        <p>${data.description}</p>
    `;

    return card;
}


// ==============================
// ADD EVENT FUNCTION
// ==============================
function addEvent(data) {

    // Remove empty state if present
    const emptyState = document.querySelector(".empty-state");
    if (emptyState) emptyState.remove();

    // Append new card
    eventContainer.appendChild(createEventCard(data));
}


// ==============================
// FORM SUBMIT HANDLING
// ==============================
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const eventData = {
        title: eventTitle.value,
        date: eventDate.value,
        category: eventCategory.value,
        description: eventDescription.value
    };

    addEvent(eventData);

    // Clear form after submit
    eventForm.reset();
});


// ==============================
// DELETE EVENT (Event Delegation)
// ==============================
eventContainer.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-btn")) {

        const card = e.target.closest(".event-card");
        card.remove();

        // If no events left → show empty message
        if (!eventContainer.querySelector(".event-card")) {
            eventContainer.innerHTML = `
                <div class="empty-state">
                    No events yet. Add your first event!
                </div>
            `;
        }
    }
});


// ==============================
// ADD SAMPLE EVENTS
// ==============================
addSampleBtn.addEventListener("click", function () {
    sampleEvents.forEach(addEvent);
});


// ==============================
// CLEAR ALL EVENTS
// ==============================
clearAllBtn.addEventListener("click", function () {
    eventContainer.innerHTML = `
        <div class="empty-state">
            No events yet. Add your first event!
        </div>
    `;
});
// ==============================
// DOM MANIPULATION DEMO
// ==============================

const demoBox = document.getElementById("demoContent");

document.addEventListener("keydown", function (e) {

    // Change text
    demoBox.innerHTML = `
        <h3>Key Pressed: ${e.key}</h3>
        <p>Key Code: ${e.keyCode}</p>
    `;

    // Change background randomly
    const randomColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
    demoBox.style.background = randomColor;

    // Add animation effect
    demoBox.style.transform = "scale(1.1)";
    demoBox.style.transition = "0.3s ease";

    setTimeout(() => {
        demoBox.style.transform = "scale(1)";
    }, 300);
});
