// import pnLogo from "./assets/pn-logo.png";
import Header from "./components/Header";
import Scores from "./components/Scores";
import { HTML_RESULTS, JAVA_RESULTS, PYTHON_RESULTS, ENGLISH_RESULTS} from "./data.js";

function App() {
  return (
    <>
      {/* <header id="header">
        <img src={pnLogo} alt="PN Logo" />
        <h1>Students results for (fake batch name))</h1>
      </header> */}
      <Header batchName="batch 2024"/>


      {/* <main className="scores-container">
        <div className="scores">
          <h1>Fake Course</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>First name 1 </td>
                <td>Last name 1 </td>
                <td>55</td>
              </tr>
              <tr>
                <td>First name 2 </td>
                <td>Last name 2 </td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main> */}
      <main className="scores-container">
        <Scores courseName="HTML" courseResults={HTML_RESULTS}/>
        <Scores courseName="JAVA" courseResults={JAVA_RESULTS}/>
        <Scores courseName="Python" courseResults={PYTHON_RESULTS}/>
        <Scores courseName="English" courseResults={ENGLISH_RESULTS}/>

      </main>
    </>
  );
}

export default App;
