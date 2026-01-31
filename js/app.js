import { generateId, validateProduct } from "./utils.js";
import { getProductsLS, saveProductsLS } from "./storage.js";
import {
  getProductsAPI,
  createProductAPI,
  deleteProductAPI,
} from "./api.js";
import { renderProducts, showMessage } from "./ui.js";

// Estado global
let products = [];

// Elementos DOM
const form = document.getElementById("productForm");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const syncBtn = document.getElementById("syncBtn");



/*  AGREGAR PRODUCTO */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value;
  const price = Number(priceInput.value);

  const error = validateProduct(name, price);
  if (error) return showMessage(error);

  const newProduct = {
    id: generateId(),
    name,
    price,
  };

  products.push(newProduct);
  saveProductsLS(products);
  renderProducts(products, handleDelete);

  await createProductAPI(newProduct);

  showMessage("Producto agregado", "green");

  form.reset();
});

/*  ELIMINAR */
const handleDelete = async (id) => {
  products = products.filter((p) => p.id !== id);

  saveProductsLS(products);
  renderProducts(products, handleDelete);

  await deleteProductAPI(id);

  showMessage("Producto eliminado", "yellow");
};

/* SINCRONIZAR API → LOCAL */
syncBtn.addEventListener("click", async () => {
  try {
    const apiData = await getProductsAPI();

    products = apiData;
    saveProductsLS(products);

    renderProducts(products, handleDelete);

    console.log("Datos del servidor:", apiData);

    showMessage("Sincronizado con API", "green");
  } catch (err) {
    console.error(err);
    showMessage("Error al sincronizar");
  }
});

/* CARGAR DESDE LOCAL STORAGE */
const init = () => {
  products = getProductsLS();
  renderProducts(products, handleDelete);
};

init();