import './App.css'

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '20px', background: '#1a1a2e', color: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ margin: 0 }}>GAME STORE</h1>
          <p style={{ margin: '5px 0 0 0', opacity: 0.8 }}>Your Gaming Paradise 🎮</p>
        </div>
      </header>

      <main style={{ flex: 1, padding: '40px 20px', background: '#f5f5f5' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5em', margin: '0 0 20px 0' }}>Welcome to Game Store</h2>
          <p style={{ fontSize: '1.2em', color: '#666', marginBottom: '30px' }}>
            Your React Game Store is being built! 🚀
          </p>

          <div style={{
            background: '#fff',
            padding: '30px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <h3>What's Coming:</h3>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left', fontSize: '1.1em' }}>
              <li>✓ All 36 Gaming Products</li>
              <li>✓ PlayStation, Xbox, Nintendo, PC Gaming</li>
              <li>✓ Shopping Cart & Checkout</li>
              <li>✓ WhatsApp Integration</li>
              <li>✓ Beautiful UI/UX</li>
            </ul>
          </div>

          <div style={{ marginTop: '40px' }}>
            <p style={{ fontSize: '1.1em', color: '#666' }}>
              Built with React + Vite<br/>
              Deployed on Vercel ⚡
            </p>
          </div>
        </div>
      </main>

      <footer style={{ padding: '20px', background: '#1a1a2e', color: '#fff', textAlign: 'center' }}>
        <p>&copy; 2026 Game Store. All rights reserved.</p>
        <a href="https://wa.me/19282742786" style={{ color: '#25d366', textDecoration: 'none', marginTop: '10px', display: 'block' }}>
          Chat with us on WhatsApp 💬
        </a>
      </footer>
    </div>
  )
}

export default App
