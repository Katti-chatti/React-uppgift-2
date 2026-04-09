//Typescript interface för props
type ProfileCardProps = {
    name: string
    job: string
    city: string
}

//Profile Card komponent
function ProfileCard ({ name, job, city }: ProfileCardProps) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Occupation: {job}</p>
            <p>City: {city}</p>
        </div>
    )
};

export default ProfileCard;