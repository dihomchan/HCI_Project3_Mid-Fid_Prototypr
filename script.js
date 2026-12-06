/* ==========================================================================
   MyREDS Digital Twin — Single-Page Guardhouse UI (English Only, No Zoom)
   ========================================================================== */

let barrierAOpen = false;
let barrierBOpen = false;

// ================= BARRIER A & B CONTROLS (GUARD PC) =================
function toggleBarrier(gate) {
  if (gate === "A") {
    barrierAOpen = !barrierAOpen;
  } else if (gate === "B") {
    barrierBOpen = !barrierBOpen;
  }
  updateBarrierButtonsText();
}

function updateBarrierButtonsText() {
  const btnA = document.getElementById("btn-barrier-a");
  const txtA = document.getElementById("barrier-a-text");
  btnA.classList.toggle("is-open", barrierAOpen);
  txtA.textContent = barrierAOpen
    ? "CLOSE BARRIER A (OPENED)"
    : "OPEN BARRIER A (CLOSED)";

  const btnB = document.getElementById("btn-barrier-b");
  const txtB = document.getElementById("barrier-b-text");
  btnB.classList.toggle("is-open", barrierBOpen);
  txtB.textContent = barrierBOpen
    ? "CLOSE BARRIER B (OPENED)"
    : "OPEN BARRIER B (CLOSED)";
}

// ================= DATA STATE =================
let verificationQueue = [
  {
    id: "Q-01",
    source: "KIOSK",
    plate: "JUV 8821",
    category: "Delivery Rider",
    unit: "No. 18, Jalan MH 3",
    time: "11:48 AM"
  },
  {
    id: "Q-02",
    source: "CAM 01 ANPR",
    plate: "JMD 4410",
    category: "E-Hailing",
    unit: "No. 07, Jalan MH 1",
    time: "11:49 AM"
  }
];

let vehicleLogs = [
  {
    id: "LOG-1014",
    plate: "JKA 7734",
    category: "Delivery Rider",
    unit: "No. 22, Jalan MH 4",
    entryTime: "11:10 AM",
    exitTime: "-",
    durationMins: 38,
    status: "OVERSTAY"
  },
  {
    id: "LOG-1013",
    plate: "JRT 5219",
    category: "Visitor",
    unit: "No. 31, Jalan MH 5 (Ahmad)",
    entryTime: "10:55 AM",
    exitTime: "-",
    durationMins: 53,
    status: "OVERSTAY"
  },
  {
    id: "LOG-1012",
    plate: "JVE 9045",
    category: "Courier",
    unit: "No. 12, Jalan MH 2 (J&T)",
    entryTime: "11:32 AM",
    exitTime: "-",
    durationMins: 16,
    status: "INSIDE"
  },
  {
    id: "LOG-1011",
    plate: "JQP 3318",
    category: "E-Hailing",
    unit: "No. 05, Jalan MH 1 (Grab)",
    entryTime: "11:38 AM",
    exitTime: "-",
    durationMins: 10,
    status: "INSIDE"
  },
  {
    id: "LOG-1010",
    plate: "VBN 4012",
    category: "Resident",
    unit: "No. 04, Jalan MH 1",
    entryTime: "08:15 AM",
    exitTime: "-",
    durationMins: 213,
    status: "INSIDE"
  },
  {
    id: "LOG-1009",
    plate: "JLM 6620",
    category: "Resident",
    unit: "No. 19, Jalan MH 3",
    entryTime: "09:05 AM",
    exitTime: "-",
    durationMins: 163,
    status: "INSIDE"
  },
  {
    id: "LOG-1008",
    plate: "JWF 1184",
    category: "Delivery Rider",
    unit: "No. 09, Jalan MH 2 (ShopeeFood)",
    entryTime: "11:02 AM",
    exitTime: "11:19 AM",
    durationMins: 17,
    status: "EXITED"
  },
  {
    id: "LOG-1007",
    plate: "WXY 3190",
    category: "Visitor",
    unit: "No. 15, Jalan MH 2 (Lim)",
    entryTime: "10:05 AM",
    exitTime: "10:28 AM",
    durationMins: 23,
    status: "EXITED"
  },
  {
    id: "LOG-1006",
    plate: "JPK 8872",
    category: "E-Hailing",
    unit: "No. 28, Jalan MH 4 (GrabCar)",
    entryTime: "09:42 AM",
    exitTime: "09:54 AM",
    durationMins: 12,
    status: "EXITED"
  },
  {
    id: "LOG-1005",
    plate: "JSM 2093",
    category: "Courier",
    unit: "No. 14, Jalan MH 3 (NinjaVan)",
    entryTime: "09:18 AM",
    exitTime: "09:41 AM",
    durationMins: 23,
    status: "EXITED"
  },
  {
    id: "LOG-1004",
    plate: "JTC 7415",
    category: "Delivery Rider",
    unit: "No. 03, Jalan MH 1 (Foodpanda)",
    entryTime: "08:50 AM",
    exitTime: "09:04 AM",
    durationMins: 14,
    status: "EXITED"
  },
  {
    id: "LOG-1003",
    plate: "BQA 5501",
    category: "Visitor",
    unit: "No. 25, Jalan MH 5 (Nurul)",
    entryTime: "08:22 AM",
    exitTime: "08:49 AM",
    durationMins: 27,
    status: "EXITED"
  },
  {
    id: "LOG-1002",
    plate: "JNR 9102",
    category: "Resident",
    unit: "No. 11, Jalan MH 2",
    entryTime: "07:30 AM",
    exitTime: "08:12 AM",
    durationMins: 42,
    status: "EXITED"
  },
  {
    id: "LOG-1001",
    plate: "JDF 3829",
    category: "Resident",
    unit: "No. 02, Jalan MH 1",
    entryTime: "07:05 AM",
    exitTime: "07:45 AM",
    durationMins: 40,
    status: "EXITED"
  }
];

let residentMessages = [
  {
    unit: "No. 18, Jalan MH 3",
    text: "Expecting Foodpanda rider (JUV 8821). Please allow entry.",
    time: "11:46 AM"
  },
  {
    unit: "No. 09, Jalan MH 1",
    text: "Visitor car arriving at 12:30 PM.",
    time: "11:30 AM"
  }
];

// ================= CLOCK & VIEW SWITCH (GUARDHOUSE / KIOSK) =================
function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toTimeString().split(" ")[0];
}
setInterval(updateClock, 1000);
updateClock();

function switchView(viewId) {
  document.querySelectorAll(".view-container").forEach((el) => el.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
  if (viewId === "guard-home") document.getElementById("btn-home").classList.add("active");
  if (viewId === "kiosk-view") document.getElementById("btn-to-kiosk").classList.add("active");
}

// ================= EDITABLE VEHICLE VERIFICATION QUEUE =================
function renderVerificationQueue() {
  const container = document.getElementById("verification-queue-list");
  if (!container) return;
  container.innerHTML = "";

  if (verificationQueue.length === 0) {
    container.innerHTML = `<div class="item-card"><span>Queue is empty. Waiting for incoming vehicles...</span></div>`;
    return;
  }

  verificationQueue.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "queue-edit-card";
    card.innerHTML = `
      <div class="queue-card-top">
        <span>[${item.source}] • ${item.time}</span>
        <span>ID: ${item.id}</span>
      </div>
      <div class="queue-edit-fields">
        <input type="text" value="${item.plate}" aria-label="Edit Plate"
               onchange="updateQueueField(${index}, 'plate', this.value.toUpperCase())" />
        <input type="text" value="${item.category}" aria-label="Edit Category"
               onchange="updateQueueField(${index}, 'category', this.value)" />
        <input type="text" value="${item.unit}" aria-label="Edit Unit"
               onchange="updateQueueField(${index}, 'unit', this.value)" />
      </div>
      <div class="queue-card-actions">
        <button class="btn-mini" onclick="rejectQueueItem(${index})">REJECT</button>
        <button class="btn-approve" onclick="approveQueueItem(${index})">✓ VERIFY & OPEN GATE</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function updateQueueField(index, field, value) {
  verificationQueue[index][field] = value;
}

function approveQueueItem(index) {
  const item = verificationQueue.splice(index, 1)[0];
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: item.plate,
    category: item.category,
    unit: item.unit,
    entryTime: nowStr,
    exitTime: "-",
    durationMins: 1,
    status: "INSIDE"
  });

  barrierAOpen = true;
  updateBarrierButtonsText();

  renderVerificationQueue();
  renderNotifications();
  renderHistoryTable();
}

function rejectQueueItem(index) {
  verificationQueue.splice(index, 1);
  renderVerificationQueue();
}

// Manual Guard PC Form
function handleManualVerify(event) {
  event.preventDefault();
  const plate = document.getElementById("pc-plate").value.trim().toUpperCase();
  const category = document.getElementById("pc-category").value.trim();
  const unit = document.getElementById("pc-unit").value.trim();
  const info = document.getElementById("pc-visitor-info").value.trim();

  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: plate,
    category: category,
    unit: info ? `${unit} (${info})` : unit,
    entryTime: nowStr,
    exitTime: "-",
    durationMins: 1,
    status: "INSIDE"
  });

  barrierAOpen = true;
  updateBarrierButtonsText();

  document.getElementById("manual-verify-form").reset();
  renderNotifications();
  renderHistoryTable();
}

// ================= KIOSK SUBMISSION =================
function handleKioskSubmit(event) {
  event.preventDefault();
  const plate = document.getElementById("kiosk-plate").value.trim().toUpperCase();
  const category = document.getElementById("kiosk-category").value.trim();
  const unit = document.getElementById("kiosk-unit").value.trim();
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  verificationQueue.unshift({
    id: "Q-0" + (verificationQueue.length + 1),
    source: "KIOSK",
    plate: plate,
    category: category,
    unit: unit,
    time: nowStr
  });

  renderVerificationQueue();

  const feedback = document.getElementById("kiosk-feedback");
  feedback.classList.remove("hidden");
  feedback.innerHTML = `✓ <strong>${plate}</strong> (${category}) → ${unit}`;
  document.getElementById("kiosk-form").reset();
}

// ================= INLINE ALERTS (OVERSTAY & RESIDENT MESSAGES) =================
function renderNotifications() {
  const overstayContainer = document.getElementById("overstay-list");
  const msgContainer = document.getElementById("resident-msg-list");
  if (!overstayContainer || !msgContainer) return;

  overstayContainer.innerHTML = "";
  msgContainer.innerHTML = "";

  const overstays = vehicleLogs.filter(
    (log) => log.category.toLowerCase() !== "resident" && log.status !== "EXITED" && log.durationMins > 30
  );

  document.getElementById("top-overstay-pill").textContent = `OVERSTAY: ${overstays.length}`;
  document.getElementById("alerts-count-badge").textContent = `TOTAL: ${overstays.length + residentMessages.length}`;

  if (overstays.length === 0) {
    overstayContainer.innerHTML = `<div class="item-card"><span>No overstay vehicles (&gt;30 mins).</span></div>`;
  } else {
    overstays.forEach((log) => {
      const card = document.createElement("div");
      card.className = "item-card overstay";
      card.innerHTML = `
        <div>
          <strong>⚠ ${log.plate}</strong> (${log.durationMins} mins)<br>
          <small>${log.category} • ${log.unit}</small>
        </div>
        <button class="btn-mini" onclick="markVehicleExited('${log.id}')">EXIT</button>
      `;
      overstayContainer.appendChild(card);
    });
  }

  residentMessages.forEach((msg) => {
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div>
        <strong>${msg.unit}</strong> <small>(${msg.time})</small><br>
        <span>${msg.text}</span>
      </div>
    `;
    msgContainer.appendChild(card);
  });
}

function simulateOverstayAlert() {
  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: "JRT " + Math.floor(1000 + Math.random() * 9000),
    category: "Visitor",
    unit: "No. 31, Jalan MH 5",
    entryTime: "10:45 AM",
    exitTime: "-",
    durationMins: 36,
    status: "OVERSTAY"
  });
  renderNotifications();
  renderHistoryTable();
}

function simulateResidentMessage() {
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  residentMessages.unshift({
    unit: "No. 27, Jalan MH 2",
    text: "GrabCar (JPP 5510) arriving to pick up resident.",
    time: nowStr
  });
  renderNotifications();
}

// ================= VEHICLE HISTORY TABLE (NO FILTERS) =================
function renderHistoryTable() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";
  document.getElementById("history-count-badge").textContent = `RECORDS: ${vehicleLogs.length}`;

  vehicleLogs.forEach((log) => {
    const tr = document.createElement("tr");
    const isOverstay = log.status === "OVERSTAY";
    tr.innerHTML = `
      <td>${log.id}</td>
      <td><strong>${log.plate}</strong></td>
      <td>${log.category}</td>
      <td>${log.unit}</td>
      <td>${log.entryTime}</td>
      <td>${log.exitTime}</td>
      <td>${log.durationMins} mins</td>
      <td><span class="status-tag ${isOverstay ? "overstay" : ""}">${log.status}</span></td>
      <td>
        ${
          log.status !== "EXITED"
            ? `<button class="btn-mini" onclick="markVehicleExited('${log.id}')">RECORD EXIT</button>`
            : "-"
        }
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function markVehicleExited(logId) {
  const log = vehicleLogs.find((item) => item.id === logId);
  if (log) {
    log.status = "EXITED";
    log.exitTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    renderNotifications();
    renderHistoryTable();
  }
}

// Initial Render
document.addEventListener("DOMContentLoaded", () => {
  updateBarrierButtonsText();
  renderVerificationQueue();
  renderNotifications();
  renderHistoryTable();
});
