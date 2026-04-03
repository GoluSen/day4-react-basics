function UserCard({name,email,city,age}) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            margin: '8px',
            width:'200px',
            display: 'inline-block'
        }}>
            <h3>{name}</h3>
            <p>📧 {email}</p>
            <p>📍 {city}</p>
            <p>🎂 {age} years old</p>
        </div>
    )
}
export default UserCard;

// Reusable UserCard component with props