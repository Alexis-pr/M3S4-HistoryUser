const list = document.getElementById("productList");
const message = document.getElementById("message");

// Mostrar mensajes
export const showMessage = (text, color = "red") => {
  message.textContent = text;
  message.className = `text-${color}-600`;

  setTimeout(() => (message.textContent = ""), 2000);
};

// Renderizar lista
export const renderProducts = (products, onDelete) => {
  list.innerHTML = "";

  products.forEach((p) => {
    const li = document.createElement("li");

    li.className =
      "flex justify-between items-center bg-gray-50 p-2 rounded shadow";

    li.innerHTML = `
      <span>${p.name} - $${p.price}</span>
      <button class="bg-red-500 text-white px-2 rounded">Eliminar</button>
    `;

    li.querySelector("button").onclick = () => onDelete(p.id);

    list.appendChild(li);
  });
};
