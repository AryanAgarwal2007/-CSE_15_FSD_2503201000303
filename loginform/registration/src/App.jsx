import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="form-box">
        <h1>Login Page</h1>

        <form>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit">Login</button>
        </form>

        <hr />

        <h2>Registration Form</h2>

        <form>
          <label>Name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Create password" />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm password" />

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default App;
