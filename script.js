const form = document.getElementById("ticket-form");
const titleInput = document.getElementById("title");
const requesterInput = document.getElementById("requester");
const prioritySelect = document.getElementById("priority");
const ticketList = document.getElementById("ticket-list");
const emptyMessage = document.getElementById("empty-message");

let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function saveTickets() {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}

function renderTickets() {
  ticketList.innerHTML = "";
  emptyMessage.style.display = tickets.length === 0 ? "block" : "none";

  tickets.forEach((ticket, index) => {
    const item = document.createElement("li");
    item.className = ticket.done ? "ticket done" : "ticket";

    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = ticket.title;

    const info = document.createElement("p");
    info.textContent = `Solicitante: ${ticket.requester} | Prioridade: ${ticket.priority}`;

    details.append(title, info);

    const actions = document.createElement("div");
    actions.className = "actions";

    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.textContent = ticket.done ? "Reabrir" : "Concluir";
    doneButton.addEventListener("click", () => {
      tickets[index].done = !tickets[index].done;
      saveTickets();
      renderTickets();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Excluir";
    deleteButton.addEventListener("click", () => {
      tickets.splice(index, 1);
      saveTickets();
      renderTickets();
    });

    actions.append(doneButton, deleteButton);
    item.append(details, actions);
    ticketList.appendChild(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  tickets.push({
    title: titleInput.value.trim(),
    requester: requesterInput.value.trim(),
    priority: prioritySelect.value,
    done: false
  });

  saveTickets();
  renderTickets();
  form.reset();
  prioritySelect.value = "Média";
  titleInput.focus();
});

renderTickets();
