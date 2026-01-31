const KEY = "products";

// Obtener productos
export const getProductsLS = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

// Guardar productos
export const saveProductsLS = (products) => {
  localStorage.setItem(KEY, JSON.stringify(products));
};
