function BlogPost({ title, author, date, description}) {
    return (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            margin: '8px',
            maxWidth: '400px'
        }}>
            <h2>{title}</h2>
            <p style={{ color: 'gray', fontSize: '12px'}}>✍️ {author} | 📅 {date}</p>
            <p>{description}</p>
        </div>
    )
}

export default BlogPost;

// BlogPost component with props