import CardItem from './CardItem';
import { useContext } from 'react';
import { ContactContext } from '../Contexts/ContactContext';
export default function Cards() {
  const { data } = useContext(ContactContext);
  return (
    <section className="app_Body_Container">
      {data.map(ele => (
        <CardItem key={ele.id} ele={ele} />
      ))}
    </section>
  );
}
