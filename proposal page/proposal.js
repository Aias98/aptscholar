// Price calculation logic
/*
document.getElementById("calculateBtn").addEventListener("click", () => {
  const pages = +document.getElementById("pages").value;
  const days = +document.getElementById("deliveryTime").value;
  const complexity = document.getElementById("complexity").value;

  if (!pages || !days || !complexity) {
    alert("Please fill all required fields.");
    return;
  }

  let rate = 10; // base $ per page
  if (complexity === "intermediate") rate = 15;
  if (complexity === "advanced") rate = 20;

  let rush = 1;
  if (days <= 2) rush = 1.5;
  else if (days <= 5) rush = 1.2;

  const total = (pages * rate * rush).toFixed(2);
  document.getElementById("costDisplay").textContent = `Estimated Cost: $${total}`;
});

// Writer selection logic
let selectedWriter = null;

document.getElementById("suggestWriter").addEventListener("click", () => {
  const writers = ["Jane Doe", "John Smith", "Amina Yusuf", "Tunde Bakare"];
  const suggestion = writers[Math.floor(Math.random() * writers.length)];
  selectedWriter = suggestion;
  document.getElementById("selectedWriterDisplay").textContent = `Suggested Writer: ${suggestion}`;
  document.getElementById("proceedPayment").disabled = false;
});

document.getElementById("browseWriter").addEventListener("click", () => {
  window.open("../browes writers/browse-writers.html", "_blank", "width=1000,height=700");
});

// Listen for writer selection from suggested-writers page
window.addEventListener("message", (event) => {
  if (event.data.type === "writerSelected") {
    selectedWriter = event.data.writer.name;
    document.getElementById("selectedWriterDisplay").textContent = `Selected Writer: ${selectedWriter}`;
    document.getElementById("proceedPayment").disabled = false;
  }
});

// Payment button
document.getElementById("proceedPayment").addEventListener("click", () => {
  if (!selectedWriter) {
    alert("Please select a writer before proceeding.");
    return;
  }
  alert(`Payment page will open for writer: ${selectedWriter}`);
  // Redirect to your payment integration
});*/

// Cost Calculation
document.getElementById("calculateBtn").addEventListener("click", () => {
  const pages = +document.getElementById("pages").value;
  const days = +document.getElementById("deliveryTime").value;
  const complexity = document.getElementById("complexity").value;

  if (!pages || !days || !complexity) {
    alert("Please fill all required fields.");
    return;
  }

  let rate = complexity === "intermediate" ? 15 : complexity === "advanced" ? 20 : 10;
  let rush = days <= 2 ? 1.5 : days <= 5 ? 1.2 : 1;
  const total = (pages * rate * rush).toFixed(2);

  document.getElementById("costDisplay").textContent = `Estimated Cost: $${total}`;
});

// Writer selection
let selectedWriter = null;

document.getElementById("suggestWriter").addEventListener("click", () => {
  const writers = ["Jane Doe", "John Smith", "Amina Yusuf", "Tunde Bakare"];
  selectedWriter = writers[Math.floor(Math.random() * writers.length)];

  document.getElementById("selectedWriterDisplay").textContent = `Suggested Writer: ${selectedWriter}`;
  document.getElementById("selectedWriterInput").value = selectedWriter;
  document.getElementById("proceedPayment").disabled = false;
});

document.getElementById("availableWriters").addEventListener("click", () => {
  window.open("../browes writers/browse-writers.html", "_blank", "width=1000,height=700");
});

// Get writer from popup
window.addEventListener("message", (event) => {
  if (event.data.type === "writerSelected") {
    selectedWriter = event.data.writer.name;
    document.getElementById("selectedWriterDisplay").textContent = `Selected Writer: ${selectedWriter}`;
    document.getElementById("selectedWriterInput").value = selectedWriter;
    document.getElementById("proceedPayment").disabled = false;
  }
});

// SweetAlert on success submit
document.getElementById("proposalForm").addEventListener("submit", function(e) {
  Swal.fire({
    icon: "success",
    title: "Proposal Submitted!",
    text: "We have received your proposal and will contact you soon.",
    confirmButtonColor: "#15c35f"
  });
});
