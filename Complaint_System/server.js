const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

// Serve HTML file
app.get('/ViewComplaint', (req, res) => {
    res.sendFile(path.join(__dirname, 'ViewComplains.html'));
});
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'RegisterComplain.html'));
});
app.get('/success', (req, res) => {
    res.sendFile(path.join(__dirname, 'success.html'));
});
app.get('/Admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

// creation of connection to database
const conn = mysql.createConnection({
  host: "localhost",
  user: "labuser",
  password: "lab123",
  database: "waqar_complaint_db"
});

conn.connect((err) => {
    if (err) {
        console.error("Database Connection Failed!");
        console.error("Error Code:", err.code);
        console.error("Error Message:", err.message);
        return;
    }
    console.log("Connected to MySQL Database");
});



// ----------------  handling of form submission -----------------------------
app.post("/submit-complaint", (req, res) => {

  const {name, email, phone, area, landmark, issue_type, complaint_date, description } = req.body;

  const insertQuery = ` INSERT INTO complaints (name, email, phone, area, landmark, issue_type, complaint_date, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  conn.query(insertQuery, [name, email, phone, area,  landmark, issue_type, complaint_date, description], (err, result) => {

    if (err) {
      console.error(err);
      return res.status(500).send("Complaint submission failed");
    }

    //   Fetch generated Complaint_ID using insertId 
    const fetchIdQuery = `SELECT Complaint_ID FROM complaints ORDER BY Complaint_ID DESC LIMIT 1; `;

    conn.query(fetchIdQuery, [result.insertId], (err2, rows) => {
      if (err2) {
        console.error(err2);
        return res.status(500).send("Could not fetch complaint ID");
      }

      const complaintID = rows[0].Complaint_ID;

      // Redirect to success page with complaint ID
      res.redirect("/success?id=" + complaintID);
    });
  });
});


// -------------------- API to gET all complaints ---------------------------------
app.get("/GetAllComplaints", (req, res) => {
  const sql = "SELECT * FROM complaints ORDER BY Complaint_ID DESC";

  conn.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json(result); // This sends the data as an array of objects
  });
});



// -------- UPDATE complaint status ------------
app.put("/updateStatus/:id", express.json(), (req, res) => {
  const id = req.params.id;
  const newStatus = req.body.status;

  const sql = "UPDATE complaints SET Complain_Status = ? WHERE Complaint_ID = ?";

  conn.query(sql, [newStatus, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ message: "Status updated successfully" });
  });
});


// -------- DELETE complaint -------------------
app.delete("/deleteComplaint/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM complaints WHERE Complaint_ID = ?";

  conn.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err });
    }
    res.json({ message: "Complaint deleted successfully" });
  });
});


// Start Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
