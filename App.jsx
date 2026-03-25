import Header from './components/Header';
import Cards from './components/Cards';
import { nanoid } from 'nanoid';
import { useState, useEffect } from 'react';
export default function App() {
  const [data, setData] = useState([]);
  useEffect(() => {
    const data = localStorage.getItem('contacts');
    if (data) setData(JSON.parse(data));
  }, []);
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
    <main className="app_Container">
      <Header clk={handleInputInfo} />
      <Cards
        objData={data}
        clkEdit={punchEdit}
        onSave={handleEdit}
        onDLT={handleDelete}
      />
    </main>
  );
}
