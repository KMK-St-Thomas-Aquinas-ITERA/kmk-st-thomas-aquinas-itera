import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'
export const alt = 'KMK St. Thomas Aquinas ITERA - Komunitas Mahasiswa Katolik'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FC696D',
          backgroundImage: 'linear-gradient(135deg, #FC696D 0%, #795900 100%)',
          fontSize: 32,
          fontWeight: 600,
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)
            `,
          }}
        />
        
        {/* Logo Container */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '24px',
            padding: '32px',
            marginBottom: '40px',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          {/* Cross Symbol as Logo */}
          <div
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '24px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            }}
          >
            <div
              style={{
                color: '#FC696D',
                fontSize: '48px',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✠
            </div>
          </div>
          
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              color: 'white',
            }}
          >
            <div
              style={{
                fontSize: '28px',
                fontWeight: 'bold',
                marginBottom: '8px',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
              }}
            >
              KMK St. Thomas Aquinas
            </div>
            <div
              style={{
                fontSize: '18px',
                opacity: 0.9,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              }}
            >
              Institut Teknologi Sumatera
            </div>
          </div>
        </div>

        {/* Main Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            color: 'white',
            maxWidth: '900px',
            padding: '0 40px',
          }}
        >
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 'bold',
              marginBottom: '20px',
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
              lineHeight: 1.2,
            }}
          >
            Komunitas Mahasiswa Katolik
          </h1>
          
          <p
            style={{
              fontSize: '24px',
              fontWeight: 400,
              opacity: 0.95,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
              lineHeight: 1.4,
              textAlign: 'center',
            }}
          >
            Bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan
          </p>
        </div>

        {/* Bottom Banner */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '100px',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '20px',
              fontWeight: '500',
            }}
          >
            <span style={{ marginRight: '12px' }}>🌐</span>
            kmk-st-thomas-aquinas-itera.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}

// Export metadata untuk SEO
export const metadata = {
  title: 'KMK St. Thomas Aquinas ITERA',
  description: 'Komunitas mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.',
}