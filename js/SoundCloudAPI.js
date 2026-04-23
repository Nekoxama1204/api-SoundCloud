export class SoundCloudAPI {
    constructor() {
        this.apiKey = '3652ce9d0fmshe36c0ea091cbcc7p14dc7ejsn965a0e7cf3c2';
        this.host = 'soundcloud-api4.p.rapidapi.com';
    }

    async getArtistInfo(username) {
        const url = `https://soundcloud-api4.p.rapidapi.com/api/artist/info?username=${username}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-host': this.host,
                'x-rapidapi-key': this.apiKey,
                'Content-Type': 'application/json'
            }
        };

        const response = await fetch(url, options);
        const data = await response.json();
        return data.data;
    }

    async getTrackInfo(fullUrl) {
        // Codificamos la URL para que no rompa la petición HTTP
        const encodedUrl = encodeURIComponent(fullUrl);
        const url = `https://soundcloud-api4.p.rapidapi.com/api/track/info?url=${encodedUrl}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-host': this.host,
                'x-rapidapi-key': this.apiKey,
                'Content-Type': 'application/json'
            }
        };

        const response = await fetch(url, options);
        return await response.json();
    }
}