async function fetchWithRetry(url, retries = 3, backoff = 3000) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Attempt ${i + 1} failed: ${error.message}`);
            if (i < retries - 1) {
                await new Promise(resolve => setTimeout(resolve, backoff));
                backoff *= 2; // Exponential backoff
            } else {
                throw error;
            }
        }
    }
}

const url = 'https://dsnetx.web.app/apps/firelinks/msg.json?ref=ExifClassic-CH-v301&r=0.5616699307762991';
fetchWithRetry(url)
    .then(data => console.log(data))
    .catch(error => console.error('Final error:', error));