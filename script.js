document.addEventListener("DOMContentLoaded", () => {
  const participantInput = document.getElementById("participantInput");
  const addparticipantButton = document.getElementById("addparticipantButton");
  const participantList = document.getElementById("participantList");
  const drawButton = document.getElementById("drawButton");
  const winnerDisplay = document.getElementById("winnerDisplay");

  const participants = JSON.parse(
    localStorage.getItem("participants") || "[]"
  );

  const saveParticipants = () => {
    localStorage.setItem("participants", JSON.stringify(participants));
  };

  const renderParticipants = () => {
    participantList.innerHTML = "";

    participants.forEach((participant, index) => {
      const li = document.createElement("li");
      li.className = "participant-item";
      li.innerHTML = `
        <span>${participant}</span>
        <button class="delete-button">Sil</button>
      `;

      li.querySelector(".delete-button").addEventListener("click", () => {
        participants.splice(index, 1);
        saveParticipants();
        renderParticipants();
      });

      participantList.appendChild(li);
    });
  };

  addparticipantButton.addEventListener("click", () => {
    const participantName = participantInput.value.trim();

    if (participantName !== "") {
      participants.push(participantName);
      participantInput.value = "";
      saveParticipants();
      renderParticipants();
    }
  });

  drawButton.addEventListener("click", () => {
    if (participants.length === 0) {
      winnerDisplay.textContent = "Katılımcı Yok!";
      return;
    }

    const randomIndex = Math.floor(Math.random() * participants.length);
    const winner = participants[randomIndex];
    winnerDisplay.textContent = `Kazanan: ${winner}`;
  });

  renderParticipants();
});