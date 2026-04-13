const btn = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");

btn.addEventListener("click", agregarTarea);

function agregarTarea() {
  const input = document.getElementById("tarea");
  const texto = input.value.trim();

  if (texto === "") {
    alert("Escribe una tarea");
    return;
  }

  const li = document.createElement("li");
  li.textContent = texto;

  // Marcar como completada
  li.addEventListener("click", () => {
    li.classList.toggle("completada");
  });

  lista.appendChild(li);
  input.value = "";
}