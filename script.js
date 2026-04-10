// script.js

// Array to hold links
let links = [];

// Function to add a link
function addLink(url, description) {
    const link = { url, description };
    links.push(link);
    console.log(`Link added: ${description} (${url})`);
}

// Function to edit a link
function editLink(index, newUrl, newDescription) {
    if (index < 0 || index >= links.length) {
        console.log('Invalid index.');
        return;
    }
    links[index] = { url: newUrl, description: newDescription };
    console.log(`Link updated: ${newDescription} (${newUrl})`);
}

// Function to delete a link
function deleteLink(index) {
    if (index < 0 || index >= links.length) {
        console.log('Invalid index.');
        return;
    }
    const deletedLink = links.splice(index, 1);
    console.log(`Link deleted: ${deletedLink[0].description} (${deletedLink[0].url})`);
}