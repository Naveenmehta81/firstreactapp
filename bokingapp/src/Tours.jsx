import Card from "./Card";

function Tours({ tours, removetoure }) {
  return (
    <>
      <div className="container">
       <h2 className="title">Plan with Me </h2>
        <div className="cards">
          {tours.map((tour) => {   // har ek data ko map kar diya card ke sht 
          console.log(tour);
          return (
            <Card
              key={tour.id}
              {...tour}
              removetoure={removetoure}
            />
          );
          
        })}
        </div>
      </div>
    </>
  );
}

export default Tours;
