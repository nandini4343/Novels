// Story Database
const stories = {
    story1: {
        title: "Oyy abbayei",
        // text: "Once upon a time, hidden deep inside enchanted mountains, there existed a kingdom lost to history..."
    },
    story2: {
        title: "Oyy Venellamma",
        // text: "A cold wind howled across the valley as the moon rose. Aric knew the wolves were watching..."
    },
    story3: {
        title: "Preyamaina neku",
        // text: "She stood by the river, bathed in moonlight, listening to the whispers carried by the breeze..."
    }
    // story4: {
    //     title: "preyasi",
    //     // text: "She stood by the river, bathed in moonlight, listening to the whispers carried by the breeze..."
    // }
};

// Open Story Modal
function openStory(storyId) {
    document.getElementById("storyModal").style.display = "flex";
    document.getElementById("storyTitle").textContent = stories[storyId].title;
    document.getElementById("storyText").textContent = stories[storyId].text;
}

// Close Story Modal
function closeStory() {
    document.getElementById("storyModal").style.display = "none";
}

window.onload = () => {
    window.scrollTo(0, 0);
};