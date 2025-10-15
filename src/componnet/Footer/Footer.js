// components/Footer.js
import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      {/* Ballon de football animé */}
      <div className="football-animation">
        <div className="football"></div>
      </div>
      
      <div className="footer-container">
        {/* Section FIFA */}
        <div className="footer-section">
          <div className="logo-section">
            <div className="fifa-logo">FIFA⚽</div>
            <p>La référence mondiale du football. Suivez tous les matchs, statistiques et actualités en temps réel.</p>
          </div>
          <div className="social-links">
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">📷</a>
            <a href="#" className="social-icon">📺</a>
          </div>
        </div>

        {/* Section Compétitions */}
        <div className="footer-section">
          <h4>🏆 Compétitions</h4>
          <ul>
            <li><a href="/world-cup">Coupe du Monde 2024</a></li>
            <li><a href="/champions-league">Ligue des Champions</a></li>
            <li><a href="/europa-league">Ligue Europa</a></li>
            <li><a href="/premier-league">Premier League</a></li>
            <li><a href="/la-liga">La Liga</a></li>
            <li><a href="/serie-a">Serie A</a></li>
          </ul>
        </div>

        {/* Section Équipes */}
        <div className="footer-section">
          <h4>👥 Équipes Nationales</h4>
          <ul>
            <li><a href="/team/france">France</a></li>
            <li><a href="/team/argentina">Argentine</a></li>
            <li><a href="/team/brazil">Brésil</a></li>
            <li><a href="/team/germany">Allemagne</a></li>
            <li><a href="/team/spain">Espagne</a></li>
            <li><a href="/team/portugal">Portugal</a></li>
          </ul>
        </div>

        {/* Section Statistiques */}
        <div className="footer-section">
          <h4>📊 Statistiques</h4>
          <ul>
            <li><a href="/stats/players">Meilleurs Buteurs</a></li>
            <li><a href="/stats/assists">Meilleurs Passeurs</a></li>
            <li><a href="/stats/teams">Classements</a></li>
            <li><a href="/stats/history">Records Historiques</a></li>
          </ul>
          
          <div className="live-matches">
            <h5>⚡ En Direct</h5>
            <div className="match">
              <span className="team">PSG</span>
              <span className="score">2 - 1</span>
              <span className="team">OM</span>
            </div>
          </div>
        </div>

        {/* Section Contact & Support */}
        <div className="footer-section">
          <h4>📞 Contact & Support</h4>
          <div className="contact-info">
            <p>📧 contact@fifa-world.com</p>
            <p>📱 +216 12 345 678</p>
            <p>📍 Tunis, Tunisia</p>
          </div>
          
          <div className="newsletter">
            <h5>📨 Newsletter</h5>
            <input type="email" placeholder="Votre email" className="newsletter-input" />
            <button className="subscribe-btn">S'abonner</button>
          </div>
        </div>
        {/* Carte 6: Joueurs du Moment */}
        <div className="footer-section">
          <h4>⭐ Joueurs du Moment</h4>
          <div className="contact-info">
            <p>⚽ <strong>Kylian Mbappé</strong> - 25 buts</p>
            <p>🎯 <strong>Lionel Messi</strong> - 18 passes</p>
            <p>⚽ <strong>Erling Haaland</strong> - 30 buts</p>
          </div>
          
          <div className="newsletter">
            <h5>🏆 Classement complet</h5>
            <button className="subscribe-btn">Voir classement</button>
          </div>
        </div>

        {/* Carte 7: Prochains Matchs */}
        <div className="footer-section">
          <h4>📅 Prochains Matchs</h4>
          <div className="upcoming-matches">
            <div className="match-fixture">
              <span className="teams">France vs Brésil</span>
              <span className="match-date">25 Mar 2024</span>
            </div>
            <div className="match-fixture">
              <span className="teams">Argentine vs Allemagne</span>
              <span className="match-date">28 Mar 2024</span>
            </div>
            <div className="match-fixture">
              <span className="teams">Espagne vs Portugal</span>
              <span className="match-date">30 Mar 2024</span>
            </div>
          </div>
          <div className="match-reminder">
            <button className="reminder-btn">⏰ Activer rappels</button>
          </div>
        </div>

        {/* Carte 8: Application Mobile */}
        <div className="footer-section app-promo">
          <h4> Application Mobile</h4>
          <img src="path/to/your-phone-image.jpg" alt="Phone Image" width="300" />
          <div className="app-features">
            <p>✅ Scores en direct</p>
            <p>✅ Notifications personnalisées</p>
            <p>✅ Statistiques détaillées</p>
            <p>✅ Vidéos des buts</p>
          </div>
          <div className="download-buttons">
            <button className="download-btn app-store">📱 App Store</button>
            <button className="download-btn play-store">🤖 Play Store</button>
          </div>
        </div>
      </div>

      {/* Section Bas du Footer */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 FIFA World App. Tous droits réservés. | Créé avec ❤️ par imen</p>
          <div className="legal-links">
            <a href="/privacy">Politique de confidentialité</a>
            <a href="/terms">Conditions d'utilisation</a>
            <a href="/cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;