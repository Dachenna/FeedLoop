import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const alt = 'FeedLoop — Stop collecting feedback you never read'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 56,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(135deg, #09090b 0%, #09090b 60%, #0c1e19 100%)',
          color: '#fafafa',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: -190,
            width: 560,
            height: 560,
            borderRadius: 280,
            border: '1px solid rgba(52, 211, 153, 0.12)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -35,
            top: -105,
            width: 390,
            height: 390,
            borderRadius: 195,
            border: '1px solid rgba(52, 211, 153, 0.1)',
            display: 'flex',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                background: '#34d399',
                display: 'flex',
              }}
            />
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 1 }}>
              FeedLoop
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 999,
              padding: '10px 16px',
              color: '#a1a1aa',
              fontSize: 15,
              letterSpacing: 1,
            }}
          >
            FEEDBACK, CLOSED LOOP
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 48,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 570,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                color: '#6ee7b7',
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: 2,
                marginBottom: 18,
              }}
            >
              SURVEYS · INBOX · AI BRIEF
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: 56,
                lineHeight: 1.05,
                fontWeight: 700,
                letterSpacing: -2,
              }}
            >
              <span>Stop collecting</span>
              <span>feedback you</span>
              <span style={{ color: '#6ee7b7' }}>never read.</span>
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 22,
                maxWidth: 520,
                color: '#a1a1aa',
                fontSize: 21,
                lineHeight: 1.45,
              }}
            >
              Turn customer answers into themes and clear next steps.
            </div>
          </div>

          <div
            style={{
              width: 420,
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 18,
              background: 'rgba(24, 24, 27, 0.94)',
              padding: 22,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: 16,
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span style={{ fontSize: 17, fontWeight: 600 }}>Your feedback brief</span>
              <span style={{ color: '#71717a', fontSize: 13 }}>THIS WEEK</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.05)',
                  padding: 13,
                }}
              >
                <span style={{ color: '#a1a1aa', fontSize: 13 }}>Responses</span>
                <span style={{ marginTop: 6, fontSize: 27, fontWeight: 600 }}>40</span>
              </div>
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.05)',
                  padding: 13,
                }}
              >
                <span style={{ color: '#a1a1aa', fontSize: 13 }}>Top theme</span>
                <span style={{ marginTop: 6, fontSize: 20, fontWeight: 600 }}>Save button</span>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: 14,
                borderRadius: 10,
                background: 'rgba(52, 211, 153, 0.08)',
                padding: 14,
              }}
            >
              <span style={{ color: '#6ee7b7', fontSize: 13, fontWeight: 600 }}>
                NEXT STEP
              </span>
              <span style={{ marginTop: 6, fontSize: 17 }}>
                Fix the mobile save flow
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 14,
                color: '#a1a1aa',
                fontSize: 14,
              }}
            >
              “The save button does nothing on Android.”
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 18,
            color: '#71717a',
            fontSize: 15,
            zIndex: 1,
          }}
        >
          <span>Collect feedback. Find the signal. Take action.</span>
          <span>FEEDLOOP</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
