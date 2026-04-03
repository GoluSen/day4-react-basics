function Button({text,color})  {
    return (
        <button style={{
            background: color || 'blue',
            color: 'white',
            padding: '8px 16px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            margin: '4px'
        }}>{text}</button>
    )
}
export default Button;