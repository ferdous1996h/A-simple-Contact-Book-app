import { useContext } from "react";
import { ContactContext } from "../Contexts/ContactContext";
export default function CardItem({ ele }) {
  const { punchEdit, handleEdit, handleDelete } = useContext(ContactContext);
  if (!ele.edit) {
    return (
      <div key={ele.id} className="single_Card">
        <span>
          <h2>{ele.name}</h2>
          <p>{ele.city}</p>
        </span>
        <button onClick={() => punchEdit(ele.id)}>Edit</button>
      </div>
    );
  } else {
    return (
      <div key={ele.id} className="single_Card">
        <form action={handleEdit.bind(null, ele.id)} className="cardForm">
          <section className="cardBox">
            <div className="input_Wrapper smallW">
              <label htmlFor="name_Id">Name</label>
              <input
                type="text"
                name="name"
                id="name_Id"
                defaultValue={ele.name}
              />
            </div>
            <div className="input_Wrapper smallW">
              <label htmlFor="city_Id">City</label>
              <input
                type="text"
                name="city"
                id="city_Id"
                required
                defaultValue={ele.city}
              />
            </div>
          </section>
          <section className="card_Bottom_BTN">
            <button
              type="button"
              className="dltBTN"
              onClick={() => handleDelete(ele.id)}
            >
              Delete
            </button>
            <div>
              <button type="button" onClick={() => punchEdit(ele.id)}>
                Cancel
              </button>
              <button type="submit" className="doneBTN">
                Save
              </button>
            </div>
          </section>
        </form>
      </div>
    );
  }
}
