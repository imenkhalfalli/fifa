import logo from './logo.svg';
import './App.css';
import Navbarr from './componnet/Navbarr'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import Liste from './componnet/Liste';
import VideoCarousel from './componnet/VideoCarousel';
import Footer from './componnet/Footer/Footer';
function App() {
  return (
    <div>
 <Navbarr/>
 <VideoCarousel />
 <Liste/>
 {/* <div className="video-container">
      <h2>Ma vidéo YouTube</h2>
     <iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/EH6p_9wXq1M"
  title="Cristiano Ronaldo – Ultimate Skills & Goals"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
 <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Mon App FIFA. Tous droits réservés.</p>
          <div className="footer-links">
            <a href="/about">À propos</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Confidentialité</a>
          </div>
        </div>
      </footer>

</div> */}
 <Footer/>


    </div>
  );
}

export default App;
