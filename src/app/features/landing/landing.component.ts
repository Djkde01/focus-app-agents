import { Component } from '@angular/core';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [],
  template: `
    <div class="landing-page">
      <!-- Header -->
      <header class="header">
        <div class="container header-content">
          <div class="logo">
            <span class="logo-icon">▲</span> Focus App
          </div>
          <nav class="nav">
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </nav>
          <button class="btn-primary cta-launch">Launch App</button>
        </div>
      </header>

      <main>
        <!-- Hero Section -->
        <section class="hero">
          <div class="container">
            <h1 class="hero-title">Find Your Flow. Unleash Your Productivity.</h1>
            <p class="hero-subtitle">The minimalist focus app with proven timers and calming soundscapes to help you get deep work done.</p>
            <button class="btn-primary btn-large">Get Started for Free</button>
            
            <div class="hero-image-placeholder">
              <!-- Placeholder for the app screenshot -->
              <div class="app-mockup">
                <div class="mockup-screen">
                  <div class="timer-display">25:00</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="features">
          <div class="container">
            <div class="section-header">
              <h2>Everything you need to stay focused</h2>
              <p>Our app is designed with simplicity and effectiveness in mind.</p>
            </div>
            
            <div class="features-grid">
              <div class="feature-card">
                <div class="feature-icon">⏱</div>
                <h3>Proven Focus Timers</h3>
                <p>Utilize the Pomodoro and 52/17 techniques to structure your work.</p>
              </div>
              <div class="feature-card">
                <div class="feature-icon">🎵</div>
                <h3>Calming Ambient Sounds</h3>
                <p>Mask distracting noises with a selection of high-quality soundscapes.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Demo Section -->
        <section class="demo">
          <div class="container">
            <h2 class="text-center">See It in Action</h2>
            
            <div class="demo-grid">
              <!-- Left Card: Timer -->
              <div class="demo-card timer-card">
                <h3>Pomodoro Timer</h3>
                <p class="demo-subtitle">25 min work, 5 min break</p>
                <div class="timer-visual">
                  <div class="time-big">25</div>
                  <div class="time-small">00</div>
                  <div class="labels">
                    <span>Minutes</span>
                    <span>Seconds</span>
                  </div>
                </div>
              </div>

              <!-- Right Card: Sounds -->
              <div class="demo-card sounds-card">
                <h3>Ambient Sounds</h3>
                <ul class="sound-list">
                  <li class="sound-item">
                    <span class="sound-icon">🌊</span>
                    <span class="sound-name">Sea</span>
                    <button class="play-icon" aria-label="Play Sea sound">▶</button>
                  </li>
                  <li class="sound-item">
                    <span class="sound-icon">💧</span>
                    <span class="sound-name">Rain</span>
                    <button class="play-icon" aria-label="Play Rain sound">▶</button>
                  </li>
                  <li class="sound-item">
                    <span class="sound-icon">☕</span>
                    <span class="sound-name">Cafe</span>
                    <button class="play-icon" aria-label="Play Cafe sound">▶</button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <div class="container footer-content">
          <p>&copy; 2024 Focus App. All rights reserved.</p>
          <div class="footer-links">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent {}