export class UI {
    constructor() {
        this.resultsContainer = document.getElementById('results-container');
    }

    showSpinner() {
        this.resultsContainer.innerHTML = `
            <div class="text-center my-5 animated-result">
                <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
                <p class="mt-3 text-muted fw-bold">Consultando la base de datos...</p>
            </div>`;
    }

    renderArtistProfile(artistData, prefs) {
        let html = `
        <div class="card border-0 rounded-4 shadow-sm hover-scale animated-result overflow-hidden">
            <div class="card-body p-5">
                <div class="row align-items-center">`;
        
        // FOTO
        if (prefs.includes('foto') && artistData.avatar_url) {
            html += `
                <div class="col-md-4 text-center mb-4 mb-md-0">
                    <img src="${artistData.avatar_url}" alt="Avatar" class="rounded-circle avatar-img">
                </div>
                <div class="col-md-8 text-center text-md-start">`;
        } else {
            html += `<div class="col-12 text-center">`;
        }

        // NOMBRE BASE
        html += `<h1 class="fw-bold mb-0">${artistData.full_name || artistData.username}</h1>`;
        html += `<p class="text-primary fs-5 mb-3">@${artistData.username}</p>`;

        // UBICACIÓN (Ciudad y País granulares)
        let locArray = [];
        if (prefs.includes('ciudad') && artistData.city) locArray.push(artistData.city);
        if (prefs.includes('pais') && artistData.country_code) locArray.push(artistData.country_code);
        if (locArray.length > 0) {
            html += `<p class="text-muted"><i class="bi bi-geo-alt-fill text-danger"></i> ${locArray.join(', ')}</p>`;
        }

        // ESTADÍSTICAS GRID
        html += `<div class="row mt-4 g-3">`;
        if (prefs.includes('seguidores')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge"><div class="fs-4 fw-bold">${artistData.followers_count.toLocaleString()}</div><small class="text-muted">Seguidores</small></div></div>`;
        }
        if (prefs.includes('pistas')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge"><div class="fs-4 fw-bold">${artistData.track_count}</div><small class="text-muted">Pistas</small></div></div>`;
        }
        if (prefs.includes('playlists')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge"><div class="fs-4 fw-bold">${artistData.playlist_count}</div><small class="text-muted">Playlists</small></div></div>`;
        }
        if (prefs.includes('likes')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge"><div class="fs-4 fw-bold">${artistData.likes_count.toLocaleString()}</div><small class="text-muted">Me gusta dados</small></div></div>`;
        }
        
        html += `</div></div></div></div></div>`; // Cierra grid y tarjeta
        this.resultsContainer.innerHTML = html;
    }

    renderTrackInfo(trackData, prefs) {
        let html = `
        <div class="card border-0 rounded-4 shadow-sm hover-scale animated-result overflow-hidden">
            <div class="card-body p-4 p-md-5">
                <div class="row mb-4">`;

        // PORTADA
        if (prefs.includes('portada') && trackData.artwork_url) {
            // SoundCloud manda la imagen a veces pequeña, cambiamos "large" a "t500x500" para mejor calidad
            let imgHq = trackData.artwork_url.replace('large', 't500x500');
            html += `
                <div class="col-md-4 text-center mb-4 mb-md-0">
                    <img src="${imgHq}" alt="Portada" class="img-fluid rounded-4 shadow" style="max-height: 250px; object-fit: cover;">
                </div>
                <div class="col-md-8 d-flex flex-column justify-content-center text-center text-md-start">`;
        } else {
            html += `<div class="col-12 text-center">`;
        }

        // TÍTULO SIEMPRE VISIBLE
        html += `<h2 class="fw-bold mb-3">${trackData.title}</h2><div class="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start mb-3">`;

        // DATOS GRANULARES EN ETIQUETAS (BADGES)
        if (prefs.includes('autor')) {
            let artista = trackData.publisher_metadata?.artist || trackData.user?.username || 'Desconocido';
            html += `<span class="badge bg-primary fs-6 py-2 px-3"><i class="bi bi-person-fill"></i> ${artista}</span>`;
        }
        if (prefs.includes('genero') && trackData.genre) {
            html += `<span class="badge bg-secondary fs-6 py-2 px-3"><i class="bi bi-tag-fill"></i> ${trackData.genre}</span>`;
        }
        if (prefs.includes('duracion')) {
            const min = Math.floor(trackData.duration / 60000);
            const sec = ((trackData.duration % 60000) / 1000).toFixed(0);
            html += `<span class="badge bg-dark fs-6 py-2 px-3"><i class="bi bi-clock-fill"></i> ${min}:${sec < 10 ? '0' : ''}${sec}</span>`;
        }
        html += `</div><div class="row g-3 mt-1">`; // Cierra badges, abre grid de stats

        // STATS
        if (prefs.includes('reproducciones')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge text-success"><i class="bi bi-play-fill fs-3 d-block"></i> <span class="fw-bold fs-5">${trackData.playback_count?.toLocaleString() || 0}</span></div></div>`;
        }
        if (prefs.includes('likes')) {
            html += `<div class="col-6 col-sm-auto"><div class="info-badge text-danger"><i class="bi bi-heart-fill fs-3 d-block"></i> <span class="fw-bold fs-5">${trackData.likes_count?.toLocaleString() || 0}</span></div></div>`;
        }
        
        html += `</div></div></div>`; // Cierra filas superiores

        // REPRODUCTOR
        if (prefs.includes('player')) {
            html += `
            <div class="mt-4 pt-4 border-top">
                <iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay" class="rounded-3 shadow-sm"
                src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${trackData.id}&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false">
                </iframe>
            </div>`;
        }

        html += `</div></div>`; // Cierra todo
        this.resultsContainer.innerHTML = html;
    }

    showError(message) {
        this.resultsContainer.innerHTML = `
        <div class="alert alert-danger animated-result shadow-sm d-flex align-items-center" role="alert">
            <i class="bi bi-exclamation-triangle-fill fs-4 me-3"></i>
            <div>${message}</div>
        </div>`;
    }
}