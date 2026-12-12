import React, { useEffect, useState } from 'react'; import './about.css';

const FALLBACK_QUOTE = '"Small daily improvements over time lead to lasting results." — BeBoard';

export function About() { const [quote, setQuote] = useState(FALLBACK_QUOTE);

useEffect(() => { let active = true;

async function fetchQuote() {
  try {
    const response = await fetch('/api/quote');

    if (!response.ok) return;

    const data = await response.json();

    if (active && data?.quote) {
      setQuote(
        data.author
          ? `"${data.quote}" — ${data.author}`
          : `"${data.quote}"`
      );
    }
  } catch (error) {
    console.error('Failed to fetch quote:', error);
  }
}

fetchQuote();

return () => {
  active = false;
};


}, []);

return ( <main className="page-main"> <h1 className="page-title">Welcome to BeBoard</h1>

  <div className="page-subtitle">
    <p className="quote-section">
      {quote}
    </p>
  </div>

  <section className="create-board-panel">
    <h2>About BeBoard</h2>

    <p>
      BeBoard is a gamified personal development platform designed
      to help you build good habits, achieve your goals, and become
      the best version of yourself.
    </p>

    <p>
      By turning personal growth into an interactive experience,
      BeBoard makes self-improvement more engaging, rewarding,
      and enjoyable.
    </p>

    <h3>Make It Your Own</h3>

    <p>
      Everyone has different goals and priorities. That&apos;s why
      BeBoard allows you to create and modify your own boards
      based on your individual needs. Whether you want to improve
      your health, develop new skills, build better habits, or
      focus on personal growth, your board is yours to customize.
    </p>

    <h3>Build Better Habits, One Goal at a Time</h3>

    <p>
      Set goals, track your progress, and celebrate your
      accomplishments. Every step forward is progress toward
      becoming a better you.
    </p>
  </section>
</main>


); }