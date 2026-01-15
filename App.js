import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Diplomas from "./components/Diplomas";
import Modules from "./components/Modules";
import ModuleDetails from "./components/ModuleDetails";
import Register from "./components/Register";
import FAQ from "./components/FAQ";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
        <h1 Republic Poly/>
          <Route
            index
            element={
              <p>School of Infocomm Course Enrolment</p>
            }
          />

          <Route path="diplomas" element={<Diplomas />}>
            <Route path=":diplomaId" element={<Modules />}>
              <Route path=":moduleId" element={<ModuleDetails />} />
            </Route>
          </Route>

          <Route path="register" element={<Register />} />

          <Route path="faq" element={<FAQ />} />

        </Route>
      </Routes>
    </Router>
  );
}
