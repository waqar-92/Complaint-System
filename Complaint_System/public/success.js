
window.onload = function () {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (id) {
        document.getElementById("complaintIdDisplay").innerText = id;
    } else {
        document.getElementById("complaintIdDisplay").innerText = "Not Available";
    }
};
