export default function Statistics({ courseResults}) {
    const scores = courseResults.map(student => student.score);
    const total = scores.reduce((acc, score) => acc + score, 0);
    const average = (total / scores.length).toFixed(2);
    const min = Math.min(...scores);
    const max = Math.max(...scores);

    return (

            <div className="total">
                <p>Total: {courseResults.length}</p>
                <div className="average">
                    <p>Average: {average}</p>
                </div>
                <div className="min">
                    <p>Min: {min}</p>
                </div>
                <div className="max">
                    <p>Max: {max}</p>
                </div>
            
            </div>  
              
            
        
    );
}

   