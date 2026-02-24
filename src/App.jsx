import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  const renderContent = () => {
    if (activeTab === 'Home') {
      return (
        <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s' }}>
          {/* LOGO FILE NAME */}
          <img 
            src="/logo.png.png" 
            alt="AJ LawnServices Logo" 
            style={{ width: '250px', height: '250px', marginBottom: '20px', borderRadius: '50%' }} 
          />
          <h1 style={{ color: '#ffffff', fontSize: '3.5rem', marginBottom: '5px' }}>
            AJ LawnServices
          </h1>
          <p style={{ fontStyle: 'italic', color: '#d1fae5', fontSize: '1.2rem', marginBottom: '10px' }}>
            Serving the community since 2024
          </p>
          
          <div style={{ 
            marginTop: '40px', 
            padding: '30px', 
            backgroundColor: '#166534',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{ color: '#ffffff', marginBottom: '15px' }}>Our Story</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#e5e7eb' }}>
              Founded by Arthur Rubio and Juan Carlos Lara, we are two college kids who decided 
              to turn our strong work ethic into a business. What started as an idea has grown 
              into a dedicated landscaping company committed to making your yard look its absolute best. 
              We bring the same dedication to your lawn as we do to our studies.
            </p>
          </div>

          <div style={{ 
            marginTop: '20px', 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '20px', 
            justifyContent: 'center' 
          }}>
            <div style={{ 
              flex: '1 1 300px', 
              padding: '25px', 
              backgroundColor: '#065f46', 
              borderRadius: '12px', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.3)' 
            }}>
              <h3 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.3rem' }}>Have questions? Contact us!</h3>
              <p style={{ color: '#d1fae5', margin: '10px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>
                📞 210-982-8119
              </p>
              <p style={{ color: '#d1fae5', margin: '10px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>
                ✉️ ajlawnservices64@gmail.com
              </p>
            </div>

            <div style={{ 
              flex: '1 1 300px', 
              padding: '25px', 
              backgroundColor: '#065f46', 
              borderRadius: '12px', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.3)' 
            }}>
              <h3 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.3rem' }}>Accepted Payments</h3>
              <p style={{ color: '#d1fae5', fontSize: '1.1rem', lineHeight: '1.8' }}>
                💵 Cash <br/>
                📱 CashApp • Venmo • Apple Pay <br/>
                💻 PayPal <br/>
                📝 Check
              </p>
            </div>
          </div>
        </div>
      )
    }
    
    if (activeTab === 'Estimates') {
      return (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>Request a Free Estimate</h2>
          <p style={{ color: '#d1fae5', marginBottom: '20px' }}>Fill out the form below and we will get back to you within 24 hours.</p>
          
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <iframe 
              src="https://docs.google.com/forms/d/e/1FAIpQLSdhIc4GD0esNuGH-yFNmkRpRZlrOKrhD3ZsdARXPBzfD_texw/viewform?embedded=true"
              width="640" 
              height="800" 
              style={{ border: 'none', borderRadius: '8px', backgroundColor: 'white' }}
              title="AJ LawnServices Estimate Form"
            >
              Loading…
            </iframe>
          </div>
        </div>
      )
    }
    
    if (activeTab === 'Reviews') {
      return (
        <div style={{ textAlign: 'center', color: '#ffffff' }}>
          <h2 style={{ marginBottom: '10px' }}>What Our Clients Say</h2>
          <p style={{ color: '#d1fae5', marginBottom: '15px' }}>Don't just take our word for it.</p>
          
          <a 
            href="https://nextdoor.com/page/aj-lawn-services-san-antonio-tx?share_platform=10&utm_campaign=1771957773671&share_action_id=24fb5fcc-0813-48c6-b21d-342080f253d4" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginBottom: '30px',
              padding: '12px 24px',
              backgroundColor: '#00b246',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s'
            }}
          >
            For more information and reviews, visit our Nextdoor page!
          </a>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '20px' 
          }}>
            <img src="/Review1.jpeg" alt="Review 1" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
            <img src="/Review2.jpeg" alt="Review 2" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
            <img src="/Review3.jpeg" alt="Review 3" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
            <img src="/Review4.jpeg" alt="Review 4" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
          </div>
        </div>
      )
    }
    
    if (activeTab === 'Pictures') {
      return (
        <div style={{ textAlign: 'center', color: '#ffffff' }}>
          <h2 style={{ marginBottom: '10px' }}>Gallery of Our Work</h2>
          <p style={{ color: '#d1fae5', marginBottom: '30px' }}>A look at some of the lawns we've transformed.</p>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '20px' 
          }}>
            <img src="/Lawn1.jpeg" alt="Lawn work 1" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
            <img src="/Lawn2.jpeg" alt="Lawn work 2" style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }} />
          </div>
        </div>
      )
    }
  }

  return (
    <div style={{ 
      fontFamily: 'sans-serif', 
      minHeight: '100vh',
      /* UPDATED TO USE .png */
      backgroundColor: '#064e3b', 
      backgroundImage: 'url("/backround.png")', 
      backgroundRepeat: 'repeat', 
      backgroundPosition: 'center',
    }}>
      
      <div style={{
        position: 'fixed',
        top: '120px',
        right: '-10px',
        backgroundColor: '#22c55e',
        color: '#ffffff',
        padding: '15px 30px 15px 20px',
        borderRadius: '30px 0 0 30px',
        fontSize: '1.4rem',
        fontWeight: 'bold',
        boxShadow: '-4px 4px 8px rgba(0,0,0,0.4)',
        zIndex: 1000
      }}>
        ¡Hablamos Español!
      </div>

      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto',
        backgroundColor: 'rgba(6, 78, 59, 0.9)', 
        minHeight: '100vh',
        boxShadow: '0 0 50px rgba(0,0,0,0.5)',
        paddingBottom: '50px'
      }}>
        <nav style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap',
          gap: '15px', 
          padding: '20px', 
          backgroundColor: '#022c22',
          borderRadius: '0 0 12px 12px',
          marginBottom: '40px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.4)',
          position: 'relative',
          zIndex: 1001
        }}>
          {['Home', 'Estimates', 'Reviews', 'Pictures'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 20px',
                backgroundColor: activeTab === tab ? '#22c55e' : 'transparent',
                color: 'white',
                border: activeTab === tab ? 'none' : '1px solid #4ade80',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        <main style={{ padding: '0 20px' }}>
          {renderContent()}
        </main>
      </div>

    </div>
  )
}

export default App