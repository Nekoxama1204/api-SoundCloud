import { SoundCloudAPI } from './SoundCloudAPI.js';
import { UI } from './UI.js';

const api = new SoundCloudAPI();
const ui = new UI();

// ARTISTA
document.getElementById('artist-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('artist-input').value.trim();
    
    // Recolectar checkboxes del artista
    const checkboxes = document.querySelectorAll('.artist-cb:checked');
    const prefs = Array.from(checkboxes).map(cb => cb.value);

    ui.showSpinner();
    try {
        const artistData = await api.getArtistInfo(username);
        ui.renderArtistProfile(artistData, prefs);
    } catch (error) {
        ui.showError("Hubo un error al obtener la información del artista.");
    }
});

// CANCIÓN
document.getElementById('track-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const artist = document.getElementById('track-artist-input').value.trim();
    const track = document.getElementById('track-name-input').value.trim();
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