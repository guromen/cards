import {Card} from "./components/Card";

export function App() {
  return (

    <div className="cards-container">
      <Card
        image="https://placehold.co/300x150"
        title="Card title"
        buttonText="Go somewhere"
        buttonLink="#"
      >
        Some quick example text to build on the card title and make up the bulk
        of the card's content.
      </Card>

      <Card title="Special title treatment" buttonText="Go somewhere">
        With supporting text below as a natural lead-in to additional content.
      </Card>
    </div>
    
  );
}
