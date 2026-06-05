import "./styles/app.css";
import { Menubar } from "./modules/Menubar";
import { Pageloader } from "./modules/Pageloader";
import { BrowserRouter } from "react-router";

export function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Menubar />
        <Pageloader />
      </div>
    </BrowserRouter>
  );
}

export default App;
