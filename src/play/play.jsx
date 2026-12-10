import React from 'react';
import './play.css';

export function Play() {
  return (
    <main className="page-main">
      <h1 className="page-title">Welcome to BeBoard</h1>

      <p className="page-subtitle">
        A gamified method for self improvement.
      </p>

      <div className="game-container">
        <h3 className="board-heading">25 Personal Development Goals</h3>

        <div id="game-board" className="game-board">
          <div>Read 12 Books</div>
          <div>Exercise 4 Times a Week</div>
          <div>Wake Up Earlier</div>
          <div>Learn a New Skill</div>
          <div>Drink More Water</div>

          <div>Practice Daily Gratitude</div>
          <div>Save Money</div>
          <div>Journal Every Day</div>
          <div>Eat Healthier</div>
          <div>Reduce Screen Time</div>

          <div>Learn a New Language</div>
          <div>Build Confidence</div>
          <div>Practice Meditation</div>
          <div>Be More Organized</div>
          <div>Travel Somewhere New</div>

          <div>Spend Time with Family</div>
          <div>Improve Public Speaking</div>
          <div>Volunteer</div>
          <div>Develop a Hobby</div>
          <div>Get Better Sleep</div>

          <div>Set Career Goals</div>
          <div>Be More Patient</div>
          <div>Overcome a Fear</div>
          <div>Practice Self-Care</div>
          <div>Learn to Cook</div>
        </div>

        <div className="game-actions">
          <button id="start-game" type="button" className="btn-calm">Start Game</button>
        </div>
      </div>
    </main>
  );
}