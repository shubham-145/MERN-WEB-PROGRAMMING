export default function course(info){
    return <div className = "course-card">
        <h5>{info.title}</h5>
        <div>Duration : {info.duration}</div>
        <div>Fees : {info.fees}/-</div>
    </div>
}