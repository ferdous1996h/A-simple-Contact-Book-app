import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import { ContactContext } from './ContactContext';
export default function ContactProvider({ children }) {
  const [data, setData] = useState(() => {
    const info = localStorage.getItem('contacts');
    return info ? JSON.parse(info) : [];
  });
  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(data));
  }, [data]);
  function handleInputInfo(formData) {
    const inputInfoName = formData.get('name');
    const inputInfoCity = formData.get('city');
    const uniqueId = nanoid();
    setData(prev => [
      ...prev,
      { id: uniqueId, name: inputInfoName, city: inputInfoCity, edit: false },
    ]);
  }
  function punchEdit(info) {
    const newColumn = [...data];
    newColumn.find(ele => ele.id === info).edit = !newColumn.find(
      ele => ele.id === info,
    ).edit;
    setData(newColumn);
  }

  function handleEdit(id, formData) {
    const name = formData.get('name');
    const city = formData.get('city');
    const newColumn = [...data];
    const grabItem = newColumn.find(ele => ele.id === id);
    grabItem.name = name;
    grabItem.city = city;
    grabItem.edit = !grabItem.edit;
    setData(newColumn);
  }

  function handleDelete(targetId) {
    const newColumn = [...data];
    const targetEle = newColumn.filter(ele => ele.id !== targetId);
    setData(targetEle);
  }
  return (
    <ContactContext.Provider
      value={{ handleInputInfo, data, punchEdit, handleEdit, handleDelete }}
    >
      <main className="app_Container">{children}</main>
    </ContactContext.Provider>
  );
}
