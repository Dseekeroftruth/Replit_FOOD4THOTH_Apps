import { useState } from "react";
import { useGetStoryNodes } from "@workspace/api-client-react";

export default function StoryEngine() {
  const { data: nodes, isLoading } = useGetStoryNodes();
  const [currentNodeId, setCurrentNodeId] = useState("start");

  if (isLoading) {
    return (
      <div className="glass glow-lime" style={{ borderRadius: '28px', padding: '48px', textAlign: 'center' }}>
        <div style={{ color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontSize: '1.2rem', animation: 'pulse 1.5s infinite' }}>
          [ LOADING NARRATIVE ARCHITECTURE... ]
        </div>
      </div>
    );
  }

  const currentNode = nodes?.find(n => n.id === currentNodeId) || nodes?.find(n => n.id === "start");

  return (
    <div className="glass glow-lime" style={{ borderRadius: '28px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{
        background: '#050505',
        border: '1px solid var(--line)',
        borderRadius: '16px',
        padding: '32px',
        minHeight: '200px',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 16, right: 16, fontSize: '0.75rem', color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}>
          NODE_ID: {currentNode?.id || 'null'}
        </div>
        
        <p style={{
          fontSize: '1.2rem',
          lineHeight: 1.8,
          color: 'var(--foreground)',
          margin: 0,
          marginTop: '16px'
        }}>
          {currentNode?.text || "The narrative stream has been severed. You are floating in the void."}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {currentNode?.choices.map((choice, i) => (
          <button
            key={i}
            onClick={() => setCurrentNodeId(choice.next)}
            style={{
              padding: '16px 24px',
              background: 'rgba(196,255,67,0.1)',
              border: '1px solid rgba(196,255,67,0.3)',
              borderRadius: '12px',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(196,255,67,0.2)';
              e.currentTarget.style.borderColor = 'var(--lime)';
              e.currentTarget.style.transform = 'translateX(8px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(196,255,67,0.1)';
              e.currentTarget.style.borderColor = 'rgba(196,255,67,0.3)';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <span style={{ color: 'var(--lime)', opacity: 0.5 }}>→</span>
            {choice.label}
          </button>
        ))}
      </div>

      <div style={{ marginTop: '16px', textAlign: 'right' }}>
        <button 
          onClick={() => setCurrentNodeId("start")}
          style={{
            background: 'none', border: 'none', color: 'var(--muted)',
            fontFamily: 'var(--font-mono)', fontSize: '0.85rem', cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          [ RESET SIMULATION ]
        </button>
      </div>

    </div>
  );
}
