import React, { useState, useEffect } from 'react';

export default function CogSciPage() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame(f => (f + 1) % 4);
    }, 400);
    return () => clearInterval(timer);
  }, []);

  const brainFrames = [
`    ▄▄▄▄▄▄▄▄▄    
  ██░░░░░░░░░██  
 ██░░██░░██░░██ 
██░░░░░█░░░░░░░░██
 ██░░░░░░░░░░░██ 
   ██████████    `,
`    ▄▄▄▄▄▄▄▄▄    
  ██░░░░░░░░██  
 ██░░██░░░██░░██ 
██░░░█░░░░░░░░░░██
 ██░░░░░░░░░░░██ 
   ██████████    `,
`    ▄▄▄▄▄▄▄▄▄    
  ██░░░░░░░░░██  
 ██░░██░░░██░██ 
██░░█░░░░░░░░░░░██
 ██░░░░░░░░░░░██ 
   ██████████    `,
`    ▄▄▄▄▄▄▄▄▄    
  ██░░░░░░░░░██  
 ██░░██░░░██░░██ 
██░░░░░░░░░░█░░██
 ██░░░░░░░░░░░██ 
   ██████████    `
  ];

  const sectionStyle = {
    padding: '20px',
    border: '1px solid #222',
    background: '#0f0f0f',
    marginBottom: '20px'
  };

  const headingStyle = {
    fontSize: '0.9rem',
    letterSpacing: '3px',
    marginBottom: '10px',
    textTransform: 'uppercase',
    color: '#fff',
    borderBottom: '1px solid #333',
    paddingBottom: '8px'
  };

  const textStyle = {
    lineHeight: '1.8',
    color: '#aaa',
    margin: 0
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      fontFamily: 'Courier New, monospace',
      padding: '40px 20px',
      color: '#e0e0e0'
    }}>
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 3px)',
        pointerEvents: 'none',
        zIndex: 100
      }} />

      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: 'normal',
          letterSpacing: '6px',
          margin: 0,
          textTransform: 'uppercase'
        }}>
          Cognitive Science
        </h1>
      </header>

      <pre style={{
        fontFamily: 'monospace',
        fontSize: '12px',
        lineHeight: '12px',
        textAlign: 'center',
        marginBottom: '40px',
        color: '#fff'
      }}>
        {brainFrames[frame]}
      </pre>

      <main style={{ maxWidth: '600px', margin: '0 auto' }}>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>What is it</h2>
          <p style={textStyle}>
             The field of cognitive science is the study of the workings of the inner human mind. Cognitive science combines a wide vast of fields like psychology, neuroscience, computer science, linguistics, and philosophy. Cognitive scientists seek to reveal the reasons behind the workings of the inner human mind and brain.         </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Memory</h2>
          <p style={textStyle}>
             Memories are not simply video recordings of events from our past, as it is also necessary to recreate the event and fill in missing information within the cognitive representation of that event. Research has shown that false memories can be implanted into an individual, with the person being unaware of this.        
 </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Attention</h2>
          <p style={textStyle}>
            There is something called "inattentional blindness," whereby an individual may focus on a scene, yet he/she may not notice an important item in the scene. In one study, subjects were asked to count basketball passes and did not notice a gorilla passing through the scene.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Why it matters</h2>
          <p style={textStyle}>
              The more we learn about the brain, the stranger it gets. The thing we use to try to understand the world is full of shortcuts and mistakes, which is rather humbling to think about.        </p>
        </section>

      </main>

      <footer style={{
        textAlign: 'center',
        marginTop: '50px',
        color: '#333',
        fontSize: '0.8rem'
      }}>
        Lab1.CogSciPage.v1
      </footer>
    </div>
  );
}
