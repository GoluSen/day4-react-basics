import BlogPost from "./BlogPost";

const blogs = [
    { id: 1, title: 'What is React', author: 'Golu', date: '01/04/2026', description: 'React is a JavaScript library for building user interfaces.'},
    { id: 2, title: 'Git Basics', author: 'Golu', date: '02/04/2026', description: 'Git is a version control system used by developers worldwide.' },
    { id: 3, title: 'npm Guide', author: 'Golu', date: '03/04/2026', description: 'npm is a package manager for JavaScript projects.' },
]

function BlogList() {
    return (
        <div>
            <h2>Blog Posts</h2>
            {blogs.map(blog => (
                <BlogPost
                key={blog.id}
                title={blog.title}
                author={blog.author}
                date={blog.date}
                description={blog.description}
                />
            ))}
        </div>
    )
}

export default BlogList;