
async function testFetch() {
    try {
        const response = await fetch('https://v2.sg.media-imdb.com/suggestion/t/The%20Matrix.json');
        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
    } catch (e) {
        console.error(e);
    }
}
testFetch();
