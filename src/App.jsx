import { useMemo, useState } from 'react';
import './styles.css';

const sections = [
  {
    id: 'hero',
    title: 'Hey Keysha.',
    text: [
      'I built this slowly.',
      'Not because I had to.',
      '',
      'Because I wanted something that could exist…',
      'Just for you.'
    ],
    note: 'Scroll when you’re ready.'
  },
  {
    id: 'truth',
    title: 'The Truth',
    text: [
      'We didn’t meet in the usual way.',
      '',
      'No random street moment.',
      'No mutual friend introduction.',
      '',
      'Just one app.',
      'Bump.',
      '',
      'One download.',
      'One profile.',
      'One conversation.',
      '',
      'And somehow…',
      'It led me to you.'
    ]
  },
  {
    id: 'beginning',
    title: 'The Beginning',
    text: [
      'I still remember when we first started talking.',
      '',
      'It didn’t feel forced.',
      'It didn’t feel like small talk.',
      '',
      'It felt easy.',
      '',
      'Like I didn’t have to pretend to be someone else.',
      'Like I could just… be me.',
      '',
      'And somehow,',
      'you made normal conversations',
      'feel like something I looked forward to.'
    ]
  },
  {
    id: 'photo-memory',
    title: 'About Your Smile',
    text: [
      'You’re probably used to people seeing photos',
      'and just saying “you look nice.”',
      '',
      'But honestly?',
      '',
      'Every time I see you smile,',
      'I just think…',
      '',
      'How did I get lucky enough',
      'to meet someone like you',
      'from something as random',
      'as an app download?'
    ]
  },
  {
    id: 'about-you',
    title: 'What Makes You Different',
    text: [
      'There are things about you',
      'that most people probably don’t even notice.',
      '',
      'But I do.',
      '',
      'The way you make conversations feel safe.',
      'The way you don’t feel fake.',
      'The way you make normal days feel less boring.',
      '',
      'You don’t even try to be special.',
      '',
      'But you are.'
    ]
  },
  {
    id: 'distance',
    title: 'Distance, But Real',
    text: [
      'Maybe we haven’t met in person yet.',
      '',
      'But that doesn’t make this feel small to me.',
      '',
      'If anything,',
      'it makes me appreciate the connection more.',
      '',
      'Because nothing about this',
      'was forced.',
      '',
      'It just happened.',
      'And I’m really glad it did.'
    ]
  }
];

function App() {
  const [entered, setEntered] = useState(false);
  const [heartsClicked, setHeartsClicked] = useState(0);
  const [password, setPassword] = useState('');
  const [passwordOk, setPasswordOk] = useState(false);
  const [showPs, setShowPs] = useState(false);

  const heartPositions = useMemo(
    () => [
      { left: '8%', top: '28%' },
      { left: '86%', top: '23%' },
      { left: '20%', top: '68%' },
      { left: '78%', top: '64%' }
    ],
    []
  );

  const unlocked = heartsClicked >= 4 || passwordOk;

  const handlePassword = (event) => {
    event.preventDefault();
    if (password.trim().toUpperCase() === 'BUMP') {
      setPasswordOk(true);
    }
  };

  return (
    <div className="app-shell">
      <section id="pre-entry" className={`pre-entry ${entered ? 'fade-away' : ''}`}>
        <p>This is not random.</p>
        <p>Out of all the people in the world…</p>
        <p>This was made for you.</p>
        <p className="signature">Keysha.</p>
        <button type="button" onClick={() => setEntered(true)}>
          Open
        </button>
      </section>

      <main className={`story ${entered ? 'show' : ''}`}>
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="panel">
            <h2>{section.title}</h2>
            {section.text.map((line, idx) => (
              <p key={`${section.id}-${idx}`} className={line ? '' : 'spacer'}>
                {line || '\u00A0'}
              </p>
            ))}
            {section.note ? <small>{section.note}</small> : null}
          </section>
        ))}

        <section id="unlock" className="panel unlock">
          <h2>There’s one last thing I want to tell you.</h2>
          <p>Unlock it.</p>
          <div className="floating-hearts" aria-label="Click floating hearts to unlock">
            {heartPositions.map((pos, idx) => (
              <button
                type="button"
                key={idx}
                className="heart-btn"
                style={pos}
                onClick={() => setHeartsClicked((val) => val + 1)}
              >
                ♥
              </button>
            ))}
          </div>

          <form onSubmit={handlePassword} className="password-row">
            <label htmlFor="unlock-password">Or type password:</label>
            <input
              id="unlock-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="BUMP"
            />
            <button type="submit">Unlock</button>
          </form>
        </section>

        <section id="final-message" className={`panel final ${unlocked ? 'revealed' : ''}`}>
          <h2>Keysha,</h2>
          <p>You don’t have to try to be amazing.</p>
          <p>You already are.</p>
          <p>I’m really glad I met you.</p>
          <p>And I’m really glad you stayed.</p>
          <p>If I never downloaded Bump,</p>
          <p>I would have never known you.</p>
          <p>And honestly?</p>
          <p>That would have been a loss.</p>
          <p>Happy Valentine’s.</p>

          <button
            type="button"
            className="moon"
            aria-label="Show hidden message"
            onClick={() => setShowPs((v) => !v)}
          >
            ✦
          </button>
        </section>

        {showPs ? (
          <section id="hidden-ps" className="panel secret">
            <h3>PS:</h3>
            <p>You make my days better</p>
            <p>without even trying.</p>
          </section>
        ) : null}
      </main>
    </div>
  );
}

export default App;
