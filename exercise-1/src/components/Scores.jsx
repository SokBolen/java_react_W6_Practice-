// import { HTML_RESULTS } from "../data";
import Statistics from "./Statistics";

export default function Scores({courseName, courseResults}) {
    function getScoreClass(score) {
        return score < 50 ? "warning" : "";
    }
    return(
        <div className="scores">
            <h1>{courseName}</h1>
            <table>
                <thead>
                    <tr>
                        <th>First name</th>
                        <th>Last name</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    {courseResults.map((student) => (
                        <tr key={student.firstName + student.lastName}>
                            <td>{student.firstName}</td>
                            <td>{student.lastName}</td>
                            <td className={getScoreClass(student.score)}>
                                {student.score}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Statistics courseResults={courseResults} />       
        </div>
        
    );
}