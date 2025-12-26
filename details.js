const API_URL =
  "https://script.google.com/macros/s/AKfycby-WI1EQH6UugYE4KJiNRp-2YX85pZiPDhQm6V5NGx2ol8rXlQrhU1pGh4REJq7yboajw/exec";

// GET ID FROM URL
const params = new URLSearchParams(window.location.search);
const leadId = params.get("id");

if (!leadId) {
  alert("Invalid lead");
} else {
  // Only fetch if leadId exists
  fetch(API_URL)
    .then(res => {
      if (!res.ok) {
        throw new Error('Network response was not ok');
      }
      return res.json();
    })
    .then(data => {
      const lead = data.find(l => l.id === leadId);
      if (!lead) {
        alert("Lead not found");
        return;
      }
      bindData(lead);
    })

}

function bindData(l) {
  document.getElementById("leadName").innerText = l.name;
  document.getElementById("uniqueId").innerText = l.id;
  document.getElementById("timestamp").innerText = l.timestamp || "-";
  document.getElementById("company").innerText = l.company || "-";
  document.getElementById("team").innerText = l.teamName || "-";
  document.getElementById("Location").innerText = l.location || "-";

  document.getElementById("appointment").innerText =
    l.appointmentDate || "-";
  document.getElementById("nextPlan").innerText =
    l.nextPlanDate || "-";
  document.getElementById("stage").innerText =
    l.completedStage || "-";

  document.getElementById("remarks").innerText =
    l.remarks || "No remarks added";

  document.getElementById("callBtn").href = `tel:${l.mobile}`;
  document.getElementById("waBtn").href = `https://wa.me/91${l.mobile}`;

  document.getElementById("updateBtn").href = l.updateLink;
}

function goBack() {
  history.back();
}
