fetch("/GetAllComplaints")
    .then(res => res.json())
    .then(data => {
        console.log("Received data:", data);
        const container = document.getElementById("ComplaintsDiv");

        data.forEach(c => {


            const box = `
                <div class="id_Status">
                    <div class="id">
                        <h2>Complaint ID : </h2>
                        <h2 class="black">${c.Complaint_ID}</h2>
                    </div>
                    <div class="status">
                        <h2>Status :</h2>
                        <h2 class="black">${c.Complain_Status}</h2>
                    </div>
                </div>

                <div class="Complaint_Info">
                    <h3>Complaint Details</h3>
                    <div class="info">
                        <div class="cata">
                            <p>Issue Type :</p>
                            <p class="black">${c.issue_type}</p>
                        </div>
                        <div class="date">
                            <p>Complaint Date :</p>
                            <p class="black">${c.complaint_date}</p>
                        </div>
                        <div class="Area">
                            <p>Complaint Area :</p>
                            <p class="black">${c.area}</p>
                        </div>
                        <div class="Near">
                            <p>Nearest Famous Place:</p>
                            <p class="black">${c.landmark}</p>
                        </div>
                        <div class="Des">
                            <p>Description:</p>
                            <p class="black">${c.description}</p>
                        </div>
                    </div>
                </div>

                <div class="Complainer">
                    <h3>Complainer's Details</h3>
                    <div class="Complainer_info">
                        <div class="name">
                            <p>Name :</p>
                            <p class="black">${c.name}</p>
                        </div>
                        <div class="email">
                            <p>Email :</p>
                            <p class="black">${c.email}</p>
                        </div>
                        <div class="mobile">
                            <p>Mobile :</p>
                            <p class="black">${c.phone}</p>
                        </div>
                    </div>
                </div>
                <hr>
                <form action="">
                    <div class="update">
                        <div class="change">
                                    <h2>Change complaint Status</h2>

                                    <input type="text" placeholder="Enter new status" name="new_status" id="status_${c.Complaint_ID}">
                                    <button class="updateButton" onclick="updateStatus('${c.Complaint_ID}')" type="button">Update Status</button>
                                </div>
                                <div class="delete">
                                    <h2>Delete Complaint</h2>

                                    <button class="updateButton" onclick="deleteComplaint('${c.Complaint_ID}')" type="button">Delete Complaint</button>
                                </div>
                            </div>
                             </form>`;

            const div = document.createElement("div");
            div.innerHTML = box;
            div.setAttribute('class', 'CBox')
            container.appendChild(div);

        });
    })
    .catch(err => console.error(err));

function updateStatus(id) {

    const newStatus = document.getElementById("status_" + id).value;

    if (!newStatus) {
        alert("Please enter a status");
        return;
    }

    fetch("/updateStatus/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: newStatus })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        location.reload();
    })
    .catch(err => console.error(err));
}



function deleteComplaint(id) {

    if (!confirm("Are you sure you want to delete this complaint?")) {
        return;
    }

    fetch("/deleteComplaint/" + id, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        location.reload();
    })
    .catch(err => console.error(err));
}



   

/*
//gemeni
// --- 1. Fetch and Display Complaints ---
fetch("/GetAllComplaints")
    .then(res => res.json())
    .then(data => {
        console.log("Received data:", data);
        const container = document.getElementById("ComplaintsDiv");
        container.innerHTML = ""; // Clear container before rendering

        data.forEach(c => {
            const box = `
                <div class="id_Status">
                    <div class="id">
                        <h2>Complaint ID : </h2>
                        <h2 class="black">${c.Complaint_ID}</h2>
                    </div>
                    <div class="status">
                        <h2>Status :</h2>
                        <h2 class="black">${c.Complain_Status}</h2>
                    </div>
                </div>

                <div class="Complaint_Info">
                    <h3>Complaint Details</h3>
                    <div class="info">
                        <div class="cata">
                            <p>Issue Type :</p>
                            <p class="black">${c.issue_type}</p>
                        </div>
                        <div class="date">
                            <p>Complaint Date :</p>
                            <p class="black">${c.complaint_date}</p>
                        </div>
                        <div class="Area">
                            <p>Complaint Area :</p>
                            <p class="black">${c.area}</p>
                        </div>
                        <div class="Near">
                            <p>Nearest Famous Place:</p>
                            <p class="black">${c.landmark}</p>
                        </div>
                        <div class="Des">
                            <p>Description:</p>
                            <p class="black">${c.description}</p>
                        </div>
                    </div>
                </div>

                <div class="Complainer">
                    <h3>Complainer's Details</h3>
                    <div class="Complainer_info">
                        <div class="name"><p>Name :</p><p class="black">${c.name}</p></div>
                        <div class="email"><p>Email :</p><p class="black">${c.email}</p></div>
                        <div class="mobile"><p>Mobile :</p><p class="black">${c.phone}</p></div>
                    </div>
                </div>
                <hr>
                <form>
                    <div class="update">
                        <div class="change">
                            <h2>Change complaint Status</h2>
                            <input type="text" placeholder="Enter new status" id="status_${c.Complaint_ID}">
                            <button class="updateButton" onclick="updateStatus(${c.Complaint_ID})" type="button">Update Status</button>
                        </div>
                        <div class="delete">
                            <h2>Delete Complaint</h2>
                            <button class="updateButton" onclick="deleteComplaint(${c.Complaint_ID})" type="button">Delete Complaint</button>
                        </div>
                    </div>
                </form>`;

            const div = document.createElement("div");
            div.innerHTML = box;
            div.setAttribute('class', 'CBox');
            // Assign an ID to the div so we can remove it from the UI easily
            div.id = `card_${c.Complaint_ID}`; 
            container.appendChild(div);
        });
    })
    .catch(err => console.error("Fetch Error:", err));

// --- 2. Function to Update Status ---
function updateStatus(id) {
    const statusInput = document.getElementById(`status_${id}`);
    const newStatus = statusInput.value;

    if (!newStatus) {
        alert("Please enter a new status.");
        return;
    }

    fetch("/UpdateStatus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id, status: newStatus })
    })
    .then(res => res.json())
    .then(data => {
        alert("Status updated successfully!");
        window.location.reload(); // Reload to show the updated status in the text
    })
    .catch(err => console.error("Update Error:", err));
}

// --- 3. Function to Delete Complaint ---
function deleteComplaint(id) {
    if (!confirm("Are you sure you want to delete this complaint?")) return;

    fetch("/DeleteComplaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id })
    })
    .then(res => res.json())
    .then(data => {
        alert("Complaint deleted.");
        // Remove the specific card from the page without reloading
        const card = document.getElementById(`card_${id}`);
        if (card) card.remove();
    })
    .catch(err => console.error("Delete Error:", err));
}*/
    
   