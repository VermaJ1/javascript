const Table = () => {
    const tabledata = [
        {
            plant: "Aloe Vera",
            lightneeds: "Bright, indirect light",
            wateringfrequency: "Every 3 weeks",
            difficulty: "Easy"
        },
        {
            plant: "Snake Plant",
            lightneeds: "Low to bright, indirect light",
            wateringfrequency: "Every 2–3 weeks",   
            difficulty: "Easy"
        },
        {
            plant: "Spider Plant",
            lightneeds: "Bright, indirect light",
            wateringfrequency: "Once a week",
            difficulty: "Easy"
        },
        {
            plant: "Pothos",
            lightneeds: "Low to bright, indirect light",
            wateringfrequency: "Every 1–2 weeks",
            difficulty: "Easy"
        }
    ]
    return (
        <>
            <table>
                <caption>Appropriate watering interval by plant type</caption>
                <thead>
                    <tr><th>Plant</th><th>Light Needs</th><th>Watering Frequency</th><th>Difficulty</th></tr>
                </thead>
                <tbody>
                    {tabledata?.map((item, i) => (
                        <tr key={i}><td>{item.plant}</td><td>{item.lightneeds}</td><td>{item.wateringfrequency}</td><td>{item.difficulty}</td></tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr><td colSpan="3">Reduce watering in winter</td></tr>
                </tfoot>
            </table>
        </>
    )
}
export default Table;

