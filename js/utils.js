// Genera IDs únicos
export const generateId = () => crypto.randomUUID();

// Validaciones básicas
export const validateProduct = (name, price) => {
  if (!name.trim()) return "El nombre es obligatorio";
  if (price <= 0) return "Precio inválido";
  return null;
};
