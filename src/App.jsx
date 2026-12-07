import React from "react";
import './App.css';

function App() {
  return (
    <>
      <header className="navbar">
        <span className="logo">🐙 GitHub</span>
        <input className="nav-search" type="text" placeholder="Type / to search" />
        <div className="nav-links">
          <a href="#">Pull requests</a>
          <a href="#">Issues</a>
          <a href="#">Marketplace</a>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h4>Top repositories</h4>
          <ul>
            <li>Aditya606398/portfolio</li>
            <li>Aditya606398/todo-app</li>
            <li>Aditya606398/calculator</li>
          </ul>
          <button className="green-btn">New</button>
        </aside>

        <main className="main">
          <h2>Good morning, Aditya606398!</h2>
          <select>
            <option>Give feedback</option>
            <option>Switch to classic dashboard</option>
          </select>
          <br />

          <textarea className="search" placeholder="Ask anything or type @ to add context"></textarea>

          <div className="actions">
            <button>Debug</button>
            <button>Agent</button>
            <button>Create issue</button>
            <select>
              <option>Create a profile README</option>
              <option>Generate a simple calculator</option>
              <option>Make a Pong game</option>
              <option>Design a Mermaid architecture overview</option>
            </select>
            <select>
              <option>Basic Git commands</option>
              <option>Git branching</option>
              <option>Advanced Git commands</option>
            </select>
          </div>

          <h3>Home</h3>
          <div className="card">
            <h4>Aditya606398 starred facebook/react</h4>
            <p>A JavaScript library for building user interfaces.</p>
          </div>
          <div className="card">
            <h4>New release: Vite 6</h4>
            <p>Next generation frontend tooling.</p>
          </div>

          <div className="download">
            <h4>The Github Copilot app</h4>
            <p>An agent driven desktop experience built natively on GitHub</p>
          </div>
        </main>

        <aside className="right">
          <h4>Latest changes</h4>
          <ul>
            <li>Copilot agent mode is now available</li>
            <li>New dashboard preview</li>
            <li>Actions performance improvements</li>
          </ul>
        </aside>
      </div>

      <footer className="footer">© 2026 GitHub clone · Terms · Privacy · Docs</footer>
    </>
  );
}

export default App;