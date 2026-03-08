import { Component } from "react";
import "./App.css";
import ToDo from "./ToDo";

class App extends Component {
  render() {
    return (
      <>
        <div>
          <ToDo />
        </div>
      </>
    );
  }
}

export default App;
