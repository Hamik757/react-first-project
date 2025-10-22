
import Card from "../../components/ToDoList/das5/Card";
import Counter from "../../components/ToDoList/das5/Counter";
import MountedComponent from "../../components/ToDoList/das5/MountedComponent";
import Timer from "../../components/ToDoList/das5/Timer";

const HomePage = () => {
  return (
    <div>
      <MountedComponent />
      <Counter />
      <Timer />
       
      <Card name="Alex" age="27">
        <h2>Վերնագիր</h2>
        <p>Որևէ բովանդակություն քարտի ներսում</p>
      </Card>
      <Card name="Elen" age="24">
        erkrord qart
      </Card>
    </div>
  );
};
export default HomePage;
