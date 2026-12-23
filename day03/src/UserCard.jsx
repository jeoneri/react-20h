const UserCard = ({ name, job, isOnline }) => {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{job}</p>
            <p>{isOnline ? "접속중" : "오프라인"}</p>
        </div>
    );
};

export default UserCard