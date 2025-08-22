import { Component } from "react";
import "./index.css";

class Calculator extends Component {
  constructor(props) {
    super(props);
    this.state = {
      input: "", // store the input value
    };
  } 
  // function to handle button clicks
  calculate = (value) => {
  if (value === "AC") {
    this.setState({ 
        input: "" 
    });
  } else if (value === "Back") {
    this.setState({ 
        input: this.state.input.slice(0, -1) 
    });
  }
  else if(value=="Clear"){
    this.setState({
        input:""
    })
  }  else if (value === "=") {
    try {
      this.setState({ 
        input: eval(this.state.input).toString()
     });
    } catch {
      this.setState({ 
        input: "Error"
     });
    }
  }
  else {
    this.setState({ input: this.state.input + value });
  }
};
  render() {
    return (
      <div className="main-container">
        <div className="calculator">
          <input type="text" id="inpValue" value={this.state.input} readOnly />
          <div className="btn-container">
            <button onClick={() => this.calculate("AC")}>AC</button>
            <button onClick={() => this.calculate("Back")}>Back</button>
            <button onClick={() => this.calculate("AC")}>Clear</button>
            <button onClick={() => this.calculate("%")}>%</button>
            <button onClick={() => this.calculate("7")}>7</button>
            <button onClick={() => this.calculate("8")}>8</button>
            <button onClick={() => this.calculate("9")}>9</button>
            <button onClick={() => this.calculate("*")}>x</button>
            <button onClick={() => this.calculate("4")}>4</button>
            <button onClick={() => this.calculate("5")}>5</button>
            <button onClick={() => this.calculate("6")}>6</button>
            <button onClick={() => this.calculate("-")}>-</button>
            <button onClick={() => this.calculate("1")}>1</button>
            <button onClick={() => this.calculate("2")}>2</button>
            <button onClick={() => this.calculate("3")}>3</button>
            <button onClick={() => this.calculate("+")}>+</button>
            <button onClick={() => this.calculate("%")}>%</button>
            <button onClick={() => this.calculate("0")}>0</button>
            <button onClick={() => this.calculate(".")}>.</button>
            <button onClick={() => this.calculate("=")}>=</button>
          </div>
        </div>
        <footer className="footer">
        Designed & Developed by &copy; <span>Aslam Sayyed </span>
      </footer>
      </div>
    );
  }
}

export default Calculator;
