import "./App.css";
import UserList from "./UserList";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>👥 User Directory</h1>
        <p>Fetched from JSONPlaceholder API</p>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
