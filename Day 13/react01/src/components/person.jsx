import course from "./course"

export default function Person(){
    const name = "Harry Osborn"
    const age = 27
    const add = "New York"

    return <div>
        <h4>{name.toUpperCase()}</h4>
        Age: {age + 1} <br />
        Address : {add}
        <hr />
        <div>
            <course title="MERN Full Stack" duration={80} fees={14000.0}/>
            <course title="Java Full Stack" duration={120} fees={18000.0}/>
            <course title="Agentic AI" duration={60} fees={12000.0}/>
            <course title="Device Drivers" duration={150} fees={24000.0}/>
        </div>
    </div>
}