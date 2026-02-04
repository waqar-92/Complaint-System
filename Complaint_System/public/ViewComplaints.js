
// async function loadComplaints() {
//     try {
//         const response = await fetch('http://localhost:3000/api/complaints');
//         const complaints = await response.json(); 

//         const container = document.getElementById('complaint-list');
//         container.innerHTML = ""; // Clear old data

//         complaints.forEach(item => {
//             // Using backticks (``) to create the HTML with all 10 dynamic fields
//             const box = `
//             <div class="CBox">
//                 <div class="id_Status">
//                     <div class="id">
//                         <h2>Complaint ID : </h2>
//                         <h2 class="black">${item.Complaint_ID}</h2>
//                     </div>
//                     <div class="status">
//                         <h2>Status :</h2>
//                         <h2 class="black">${item.Complain_Status}</h2>
//                     </div>
//                 </div>

//                 <div class="Complaint_Info">
//                     <h3>Complaint Details</h3>
//                     <div class="info">
//                         <div class="cata">
//                             <p>Issue Type :</p>
//                             <p class="black">${item.issue_type}</p>
//                         </div>
//                         <div class="date">
//                             <p>Complaint Date :</p>
//                             <p class="black">${item.comp_date}</p>
//                         </div>
//                         <div class="Area">
//                             <p>Complaint Area :</p>
//                             <p class="black">${item.comp_area}</p>
//                         </div>
//                         <div class="Near">
//                             <p>Nearest Famous Place:</p>
//                             <p class="black">${item.famous_place}</p>
//                         </div>
//                         <div class="Des">
//                             <p>Description:</p>
//                             <p class="black">${item.description}</p>
//                         </div>
//                     </div>
//                 </div>

//                 <div class="Complainer">
//                     <h3>Complainer's Details</h3>
//                     <div class="Complainer_info">
//                         <div class="name">
//                             <p>Name :</p>
//                             <p class="black">${item.user_name}</p>
//                         </div>
//                         <div class="email">
//                             <p>Email :</p>
//                             <p class="black">${item.user_email}</p>
//                         </div>
//                         <div class="mobile">
//                             <p>Mobile :</p>
//                             <p class="black">${item.user_mobile}</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>`;

//             // Add this complete box to the container
//             container.innerHTML += box;
//         });

//     } catch (error) {
//         console.error("Oops! Something went wrong while fetching data:", error);
//     }
// }

// // Call the function to display the boxes
// loadComplaints();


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
                </div>`;

                const div = document.createElement("div");
            div.innerHTML = box;
            div.setAttribute('class','CBox')
            container.appendChild(div);

        });
    })
    .catch(err => console.error(err));