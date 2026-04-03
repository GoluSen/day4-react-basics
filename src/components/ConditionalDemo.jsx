function ConditionalDemo({ isLoggedIn, score}) {
    return (
        <div style={{padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', margin: '8px', maxWidth: '400px'}}>
            <h3>Conditional Rendering Examples</h3>

            {/* && operators */}
            {isLoggedIn && <p>✅ Welcome back, Golu!</p>}
            {isLoggedIn && <p>❌ Please login first</p>}

            {/* Ternary operator */}
            <p>{isLoggedIn ? '🟢 Status: Online' : '🔴 Status: Offline'}</p>

            {/* score based condition */}
            <p>
                {score >= '90' ? '🏆 Grade: A' 
                : score >= 70 ? '👍 Grade: B' 
                : score >= 50 ? '😐 Grade: C' 
                : '❌ Grade: F'} 
            </p>
        </div>
    )
}

export default ConditionalDemo;