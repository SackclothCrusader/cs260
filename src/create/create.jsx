import React from 'react';
import './create.css';

export function Create() {
  return (
    <main class="page-main">
      <h1 class="page-title">Welcome to BeBoard</h1>

      <p class="page-subtitle">
        A gamified method for self improvement.
      </p>

      <section class="create-board-panel">
        <h3 class="goals-heading">25 Personal Development Goals</h3>

        <div class="goal-grid-wrap">
          <table class="goal-grid">
            <tbody>
              <tr>
                <td>Read 12 Books</td>
                <td>Exercise 4 Times a Week</td>
                <td>Wake Up Earlier</td>
                <td>Learn a New Skill</td>
                <td>Drink More Water</td>
              </tr>
              <tr>
                <td>Practice Daily Gratitude</td>
                <td>Save Money</td>
                <td>Journal Every Day</td>
                <td>Eat Healthier</td>
                <td>Reduce Screen Time</td>
              </tr>
              <tr>
                <td>Learn a New Language</td>
                <td>Build Confidence</td>
                <td>Practice Meditation</td>
                <td>Be More Organized</td>
                <td>Travel Somewhere New</td>
              </tr>
              <tr>
                <td>Spend Time with Family</td>
                <td>Improve Public Speaking</td>
                <td>Volunteer</td>
                <td>Develop a Hobby</td>
                <td>Get Better Sleep</td>
              </tr>
              <tr>
                <td>Set Career Goals</td>
                <td>Be More Patient</td>
                <td>Overcome a Fear</td>
                <td>Practice Self-Care</td>
                <td>Learn to Cook</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="board-maker">
          <button id="Make New Board" type="button" class="btn-calm">Make New Board</button>
        </div>
      </section>
    </main>
  );
}