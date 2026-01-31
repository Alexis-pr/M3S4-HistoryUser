const URL = "http://localhost:3000/products";

// GET
export const getProductsAPI = async () => {
  const res = await fetch(URL);
  return await res.json();
};

// POST
export const createProductAPI = async (product) => {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  return await res.json();
};

// PUT
export const updateProductAPI = async (product) => {
  const res = await fetch(`${URL}/${product.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  return await res.json();
};

// DELETE
export const deleteProductAPI = async (id) => {
  await fetch(`${URL}/${id}`, { method: "DELETE" });
};
