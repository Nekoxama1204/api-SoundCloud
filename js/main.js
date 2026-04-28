import { SoundCloudAPI } from './SoundCloudAPI.js';
import { UI } from './UI.js';

const api = new SoundCloudAPI();
const ui = new UI();

// ARTISTA
document.getElementById('artist-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtenemos el texto, lo pasamos a minúsculas y cambiamos espacios por guiones
    let rawUsername = document.getElementById('artist-input').value.trim();
    const username = rawUsername.toLowerCase().replace(/\s+/g, '-');
    
    // Recolectar checkboxes del artista
    const checkboxes = document.querySelectorAll('.artist-cb:checked');
    const prefs = Array.from(checkboxes).map(cb => cb.value);

    ui.showSpinner();
    try {
        const artistData = await api.getArtistInfo(username);
        ui.renderArtistProfile(artistData, prefs);
    } catch (error) {
        ui.showError("Hubo un error al obtener la información del artista. Verifica que el nombre sea correcto.");
    }
});

// CANCIÓN
document.getElementById('track-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Aplicamos el formato de minúsculas y guiones también aquí
    let rawArtist = document.getElementById('track-artist-input').value.trim();
    const artist = rawArtist.toLowerCase().replace(/\s+/g, '-');
    
    let rawTrack = document.getElementById('track-name-input').value.trim();
    const track = rawTrack.toLowerCase().replace(/\s+/g, '-');
    
    const fullUrl = `https://soundcloud.com/${artist}/${track}`;
    
    // Recolectar checkboxes del track
    const checkboxes = document.querySelectorAll('.track-cb:checked');
    const prefs = Array.from(checkboxes).map(cb => cb.value);

    ui.showSpinner();
    try {
        const trackData = await api.getTrackInfo(fullUrl);
        if(trackData.track === null || trackData.title === undefined) {
             ui.showError("SoundCloud bloqueó esta petición, los derechos son privados o la ruta no existe.");
             return;
        }
        ui.renderTrackInfo(trackData, prefs);
    } catch (error) {
        ui.showError("Hubo un error en la conexión con la API de canciones.");
    }
});