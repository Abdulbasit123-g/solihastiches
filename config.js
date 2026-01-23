// SOLIHA STITCHES - Global Configuration
const CONFIG = {
    // URL of your hosted backend on Render
    // Replace this once you have your Render URL
    API_URL: window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.protocol === 'file:'
        ? 'http://localhost:3000/api'
        : 'https://solihastiches.vercel.app/api',

    CONTACT_EMAIL: 'olatunjisoliatmodupeoluwa@gmail.com',
    WHATSAPP_NUMBER: '2349045308990',
    CURRENCY: 'NGN'
};

if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
