const html5QrCode = new Html5Qrcode("preview");

const statusEl = document.getElementById("cameraStatus");
const statusText = statusEl.querySelector(".status__text");
const logList = document.getElementById("logList");
const logEmpty = document.getElementById("logEmpty");
const logCount = document.getElementById("logCount");

let currentFacingMode = "user"; // "user" = frontal, "environment" = traseira
let isScanning = false;
const captured = [];

function setStatus(msg, state) {
  statusText.textContent = msg;
  statusEl.classList.remove("status--active", "status--error");
  if (state) statusEl.classList.add("status--" + state);
}

function addCapture(code) {
  captured.push(code);
  if (logEmpty) logEmpty.remove();

  const li = document.createElement("li");
  li.innerHTML =
    '<span class="log__index">' +
    String(captured.length).padStart(2, "0") +
    '</span><span class="log__value"></span>';
  li.querySelector(".log__value").textContent = code;
  logList.prepend(li);
  logCount.textContent = captured.length;
}

function onScanSuccess(decodedText) {
  addCapture(decodedText.slice(0, 120));
}

function onScanFailure() {
  // sem QR neste frame — ignorar
}

function startScanner(facingMode) {
  const config = { fps: 10, qrbox: { width: 230, height: 230 } };

  const doStart = () => {
    setStatus("Solicitando acesso à câmera…");
    html5QrCode
      .start({ facingMode: facingMode }, config, onScanSuccess, onScanFailure)
      .then(() => {
        isScanning = true;
        setStatus("Câmera ativa", "active");
      })
      .catch((err) => {
        isScanning = false;
        console.error(err);
        const msg = String(err).toLowerCase();
        if (msg.includes("permission")) {
          setStatus("Permissão de câmera negada — habilite nas configurações do navegador", "error");
        } else if (location.protocol !== "https:" && location.hostname !== "localhost") {
          setStatus("Requer HTTPS ou localhost para acessar a câmera", "error");
        } else {
          setStatus("Não foi possível iniciar a câmera", "error");
        }
      });
  };

  if (isScanning) {
    html5QrCode
      .stop()
      .then(() => html5QrCode.clear())
      .then(doStart)
      .catch(doStart);
  } else {
    doStart();
  }
}

startScanner(currentFacingMode);

$('[name="options"]').on("change", function () {
  currentFacingMode = $(this).val() == "1" ? "user" : "environment";
  startScanner(currentFacingMode);
});

const downloadToFile = (content, filename, contentType) => {
  const a = document.createElement("a");
  const file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
};

document.getElementById("btnSave").addEventListener("click", () => {
  const typee = document.querySelector('input[name="typ"]:checked').value;
  const content =
    typee === "csv"
      ? "indice,codigo\n" + captured.map((c, i) => i + 1 + ',"' + c.replace(/"/g, '""') + '"').join("\n")
      : captured.join("\r\n");

  downloadToFile(content, "codigos." + typee, "text/plain");
});