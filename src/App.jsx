import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: true },
  { id: 3, description: "Charge", quantity: 1, packed: false },
];

export default function App() {
  const [itemList, setItemList] = useState(initialItems);

  const handleAdd = (newItem) => {
    setItemList([...itemList, newItem]);
  };

  const handleDelete = (id) => {
    setItemList(itemList.filter((it) => it.id !== id));
  };

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAdd} />
      <PackingList items={itemList} onDeleteItem={handleDelete} />
      <Stats items={itemList} />
    </div>
  );
}

function Logo() {
  return <h1>🌴 Far Away 💼</h1>;
}

function Form({ onAddItem }) {
  const [formInputs, setFormInputs] = useState({
    select: 1,
    input: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formInputs.input) return;
    const newItem = {
      id: Date.now(),
      quantity: formInputs.select,
      description: formInputs.input,
      packed: false,
    };
    onAddItem(newItem);
    setFormInputs({ select: 1, input: "" });
  };
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍 trip?</h3>
      <select
        value={formInputs.select}
        onChange={(event) => {
          setFormInputs({ ...formInputs, select: +event.target.value });
        }}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item ..."
        value={formInputs.input}
        onChange={(event) => {
          setFormInputs({ ...formInputs, input: event.target.value });
        }}
      />
      <button>Add</button>
    </form>
  );
}

function PackingList({ items, onDeleteItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item item={item} key={item.id} onDeleteItem={onDeleteItem} />
        ))}
      </ul>
    </div>
  );
}

function Item({ item, onDeleteItem }) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {" "}
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}

function Stats({ items }) {
  const total = items.length;
  const packed = items.filter((i) => i.packed).length;
  const percent = total ? Math.round((packed / total) * 100) : 0;
  return (
    <footer className="stats">
      <em>
        💼 You have {total} items on your list, and you already packed {packed}{" "}
        ({percent}%)
      </em>
    </footer>
  );
}
