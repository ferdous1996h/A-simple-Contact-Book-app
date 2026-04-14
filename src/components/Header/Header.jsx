import { useContext } from 'react';
import { ContactContext } from '../Contexts/ContactContext';
export default function Header() {
  const { handleInputInfo } = useContext(ContactContext);
  return (
    <>
      <section className="header_Top">
        <h1>Contact Book</h1>
        <p>Keep track of where your friends live</p>
      </section>

      <section className="header_Input">
        <form action={handleInputInfo}>
          <div className="input_Wrapper">
            <label htmlFor="name_Id">Name</label>
            <input type="text" name="name" id="name_Id" required />
          </div>
          <div className="input_Wrapper">
            <label htmlFor="city_Id">City</label>
            <input type="text" name="city" id="city_Id" required />
          </div>
          <button type="submit" className="addC">
            Add contact
          </button>
        </form>
      </section>
    </>
  );
}
