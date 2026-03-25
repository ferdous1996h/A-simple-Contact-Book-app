import Header from './components/Header';
import Cards from './components/Cards';
import { nanoid } from 'nanoid';
import { useState } from 'react';
export default function App() {
  const [data, setData] = useState([]);
  function handleInputInfo(formData) {
    const inputInfoName = formData.get('name');
    const inputInfoCity = formData.get('city');
    const uniqueId = nanoid();
    setData(prev => [
      ...prev,
      { id: uniqueId, name: inputInfoName, city: inputInfoCity },
    ]);
  }
  return (
    <main className="app_Container">
      <Header clk={handleInputInfo} />
      <Cards objData={data} />
    </main>
  );
}
