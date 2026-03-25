
export default function Cards({ objData }) {
  return (
    <section className="app_Body_Container">
      {console.log(objData)}

      {objData.map((ele) => (
        <div key={ele.id} className="single_Card">
          <span>
            <h2>{ele.name}</h2>
            <p>{ele.city}</p>
          </span>
          <button>Edit</button>
        </div>
      ))}
    </section>
  );
}
