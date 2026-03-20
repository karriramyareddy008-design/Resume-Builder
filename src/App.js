import React, { useState } from "react";
import html2pdf from "html2pdf.js";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");

  const clearData = () => {
    setName("");
    setEmail("");
    setSkills("");
    setEducation("");
  };

  const downloadPDF = () => {
    const element = document.getElementById("resume");
    html2pdf().from(element).save();
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-around", padding: "20px" }}>
      
      {/* Form Section */}
      <div style={{ width: "40%" }}>
        <h2>Enter Details</h2>

        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br /><br />
        <input type="text" placeholder="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} /><br /><br />
        <input type="text" placeholder="Education" value={education} onChange={(e) => setEducation(e.target.value)} /><br /><br />

        <button onClick={clearData}>Clear</button>

        <br /><br />
        <button onClick={downloadPDF}>Download PDF</button>
      </div>

      {/* Preview Section */}
      <div id="resume" style={{ width: "40%", border: "1px solid black", padding: "20px" }}>
        <h2>Resume Preview</h2>

        <h3>{name}</h3>
        <p>{email}</p>

        <h4>Skills</h4>
        <p>{skills}</p>

        <h4>Education</h4>
        <p>{education}</p>
      </div>

    </div>
  );
}

export default App;