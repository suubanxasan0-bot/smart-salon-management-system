let customers = JSON.parse(localStorage.getItem("customers")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let services = JSON.parse(localStorage.getItem("services")) || [
  { name: "Haircut", price: 20 },
  { name: "Hair Styling", price: 30 },
  { name: "Nails", price: 25 },
  { name: "Facial", price: 35 }
];

function saveData() {
  localStorage.setItem("customers", JSON.stringify(customers));
  localStorage.setItem("appointments", JSON.stringify(appointments));
  localStorage.setItem("services", JSON.stringify(services));
}

function updateDashboard() {
  document.getElementById("customerCount").textContent = customers.length;
  document.getElementById("appointmentCount").textContent = appointments.length;
  document.getElementById("serviceCount").textContent = services.length;

  let income = appointments.reduce((sum, item) => sum + Number(item.price), 0);
  document.getElementById("incomeTotal").textContent =
    "£" + income.toFixed(2);
}

function showPage(page) {
  document.getElementById("pageTitle").textContent = page;
  const content = document.getElementById("content");

  if (page === "Dashboard") {
    content.innerHTML = `
      <div class="cards">
        <div class="card"><h3>Customers</h3><p>${customers.length}</p></div>
        <div class="card"><h3>Appointments</h3><p>${appointments.length}</p></div>
        <div class="card"><h3>Services</h3><p>${services.length}</p></div>
        <div class="card"><h3>Total Income</h3><p>£${getIncome().toFixed(2)}</p></div>
      </div>`;
  }

  else if (page === "Customers") {
    content.innerHTML = `
      <div class="panel">
        <h2>Add Customer</h2>
        <input id="customerName" placeholder="Customer name">
        <input id="customerPhone" placeholder="Phone number">
        <button onclick="addCustomer()">Add Customer</button>
        <div id="customerList"></div>
      </div>`;
    renderCustomers();
  }

  else if (page === "Services") {
    content.innerHTML = `
      <div class="panel">
        <h2>Salon Services</h2>
        <input id="serviceName" placeholder="Service name">
        <input id="servicePrice" type="number" placeholder="Price (£)">
        <button onclick="addService()">Add Service</button>
        <div id="serviceList"></div>
      </div>`;
    renderServices();
  }

  else if (page === "Appointments" || page === "Bookings") {
    content.innerHTML = `
      <div class="panel">
        <h2>New Appointment</h2>
        <input id="bookingCustomer" placeholder="Customer name">
        <select id="bookingService">
          ${services.map((s, i) => `<option value="${i}">${s.name} - £${s.price}</option>`).join("")}
        </select>
        <input id="bookingDate" type="date">
        <input id="bookingTime" type="time">
        <button onclick="addAppointment()">Save Booking</button>
        <div id="appointmentList"></div>
      </div>`;
    renderAppointments();
  }

  else if (page === "Payments" || page === "Finance" || page === "Accounting") {
    content.innerHTML = `
      <div class="panel">
        <h2>Financial Summary</h2>
        <h3>Total income: £${getIncome().toFixed(2)}</h3>
        <p>Income is calculated from saved appointments.</p>
      </div>`;
  }

  else {
    content.innerHTML = `
      <div class="panel">
        <h2>${page}</h2>
        <p>This section is ready for future development.</p>
      </div>`;
  }
}

function addCustomer() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();

  if (!name) return alert("Enter customer name");

  customers.push({ name, phone });
  saveData();
  showPage("Customers");
  updateDashboard();
}

function renderCustomers() {
  document.getElementById("customerList").innerHTML =
    `<table><tr><th>Name</th><th>Phone</th></tr>
    ${customers.map(c => `<tr><td>${escapeHTML(c.name)}</td><td>${escapeHTML(c.phone)}</td></tr>`).join("")}
    </table>`;
}

function addService() {
  const name = document.getElementById("serviceName").value.trim();
  const price = Number(document.getElementById("servicePrice").value);

  if (!name || price <= 0) return alert("Enter a valid service and price");

  services.push({ name, price });
  saveData();
  showPage("Services");
  updateDashboard();
}

function renderServices() {
  document.getElementById("serviceList").innerHTML =
    `<table><tr><th>Service</th><th>Price</th></tr>
    ${services.map(s => `<tr><td>${escapeHTML(s.name)}</td><td>£${Number(s.price).toFixed(2)}</td></tr>`).join("")}
    </table>`;
}

function addAppointment() {
  const customer = document.getElementById("bookingCustomer").value.trim();
  const serviceIndex = Number(document.getElementById("bookingService").value);
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const service = services[serviceIndex];

  if (!customer || !date || !time || !service) {
    return alert("Complete all booking details");
  }

  appointments.push({
    customer,
    service: service.name,
    price: service.price,
    date,
    time
  });

  saveData();
  showPage("Appointments");
  updateDashboard();
}

function renderAppointments() {
  document.getElementById("appointmentList").innerHTML =
    `<table><tr><th>Customer</th><th>Service</th><th>Date</th><th>Time</th><th>Price</th></tr>
    ${appointments.map(a => `<tr>
      <td>${escapeHTML(a.customer)}</td>
      <td>${escapeHTML(a.service)}</td>
      <td>${escapeHTML(a.date)}</td>
      <td>${escapeHTML(a.time)}</td>
      <td>£${Number(a.price).toFixed(2)}</td>
    </tr>`).join("")}
    </table>`;
}

function getIncome() {
  return appointments.reduce((sum, a) => sum + Number(a.price), 0);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[char]);
}

updateDashboard();