import React from 'react';
import './boards.css';


export function Boards() {
  return (
    <main class="page-main">
      <h1 class="page-title">Welcome to BeBoard</h1>

      <p class="page-subtitle">
        A gamified method for self improvement.
      </p>

      {/* Database information placeholder */}
      <div class="board-list">
        <h2 class="boards-section-title">My Boards</h2>

        <div class="boards-grid">
          <div class="board-card">
            <div class="board-card-header">
              <h3 class="board-card-title">Daily Habits</h3>
              <p class="board-progress">12 / 25 Completed</p>
            </div>

            <table class="mini-board">
              <tbody>
                <tr><td class="is-done">✓</td><td class="is-done">✓</td><td>3</td><td>4</td><td>5</td></tr>
                <tr><td>6</td><td class="is-done">✓</td><td>8</td><td>9</td><td>10</td></tr>
                <tr><td>11</td><td>12</td><td class="is-done">✓</td><td>14</td><td>15</td></tr>
                <tr><td>16</td><td>17</td><td>18</td><td class="is-done">✓</td><td>20</td></tr>
                <tr><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td></tr>
              </tbody>
            </table>
          </div>

          <div class="board-card">
            <div class="board-card-header">
              <h3 class="board-card-title">Fitness Goals</h3>
              <p class="board-progress">8 / 25 Completed</p>
            </div>

            <table class="mini-board">
              <tbody>
                <tr><td class="is-done">✓</td><td>2</td><td>3</td><td class="is-done">✓</td><td>5</td></tr>
                <tr><td>6</td><td>7</td><td class="is-done">✓</td><td>9</td><td>10</td></tr>
                <tr><td>11</td><td>12</td><td>13</td><td>14</td><td class="is-done">✓</td></tr>
                <tr><td>16</td><td class="is-done">✓</td><td>18</td><td>19</td><td>20</td></tr>
                <tr><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td></tr>
              </tbody>
            </table>
          </div>

          <div class="board-card">
            <div class="board-card-header">
              <h3 class="board-card-title">Personal Growth</h3>
              <p class="board-progress">5 / 25 Completed</p>
            </div>

            <table class="mini-board">
              <tbody>
                <tr><td>1</td><td class="is-done">✓</td><td>3</td><td>4</td><td>5</td></tr>
                <tr><td class="is-done">✓</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
                <tr><td>11</td><td>12</td><td class="is-done">✓</td><td>14</td><td>15</td></tr>
                <tr><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td></tr>
                <tr><td class="is-done">✓</td><td>22</td><td>23</td><td>24</td><td>25</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}