import Navbar from "./components/Navbar";
import Button from "./components/Button";
import UserCard from "./components/UserCard";
import ProductList from "./components/ProductList";
import BlogList from "./components/BlogList";
import ConditionalDemo from "./components/ConditionalDemo";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <h1>Day 4 - React Basics</h1>
      <Button text="Click Me" color="blue" />
      <Button text="Delete" color="red" />
      <Button text="Success" color="green" />
      <h2>Users</h2>
      <UserCard name="Golu Sen" email="golu@gmail.com" city="Vidisha" age={21} />
      <UserCard name="Raj Kumar" email="raj@gmail.com" city="Bhopal" age={25} />
      <UserCard name="Priya Sharma" email="priya@gmail.com" city="Delhi" age={19} />
      <ProductList/>
      <BlogList />
      <h2>Conditional Rendering</h2>
      <Conditional isLoggedIn={true} score={85} />
      <ConditionalDemo isLoggedIn={false} score={45} />
      <Footer/>
    </div>
  )
}
export default App;