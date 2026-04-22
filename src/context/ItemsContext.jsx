import { createContext, useContext, useState } from "react";

const ItemsContext = createContext(null);

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [initialized, setInitialized] = useState(false);

  const addItem = (item) => {
    const newItem = { ...item, id: Date.now(), userId: 1, createdAt: new Date().toISOString() };
    setItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateItem = (id, data) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ItemsContext.Provider value={{ items, setItems, addItem, updateItem, deleteItem, initialized, setInitialized }}>
      {children}
    </ItemsContext.Provider>
  );
}

export const useItems = () => useContext(ItemsContext);
