import { school } from '../../data/content';
import './Map2GIS.css';

export default function Map2GIS() {
  return (
    <div className="map-2gis">
      <iframe
        title="Мектептин жайгашкан жери — Google Maps"
        src={school.mapEmbed}
        className="map-2gis__frame"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={school.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="map-2gis__link"
      >
        Google Mapsте толук карта →
      </a>
    </div>
  );
}
