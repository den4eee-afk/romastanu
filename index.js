document.addEventListener("DOMContentLoaded", () => {
    const startContainer = document.querySelector(".container.start");
    const mainContainer = document.querySelector(".container.main");
    const answersContainer = document.querySelector(".answers-container");

    // Albums and their songs
    const albumsData = {
        Rammstein: {
            "Herzeleid": ["Wollt ihr das Bett in Flammen sehen?", "Der Meister", "Weißes Fleisch", "Asche zu Asche", "Seemann", "Du riechst so gut", "Das alte Leid", "Heirate mich", "Herzeleid", "Laichzeit", "Rammstein"],
            "Sehnsucht": ["Sehnsucht", "Engel", "Tier", "Bestrafe mich", "Du hast", "Buck dich", "Spiel mit mir", "Klavier", "Alter Mann", "Eifersucht", "Küss mich (Fellfrosch)"],
            "Sonne": ["Mein Herz brennt", "Links 2-3-4", "Ich will", "Sonne", "Feuer frei!", "Zwitter", "Adios", "Nebel", "Rein raus",],
            "Reise Reise": ["Reise, Reise", "Mein Teil", "Amerika", "Ohne dich", "Los", "Moskau", "Dalai Lama", "Amour", "Morgenstern", "Stein um Stein", "Keine Lust"],
            "Rosenrot": ["Benzin", "Rosenrot", "Mann gegen Mann", "Spring", "Wo bist du?", "Stirb nicht vor mir (Don't Die Before I Do)", "Zerstören", "Hilf mir", "Te quiero puta!", "Feuer und Wasser", "Ein Lied"],
            "Liebe ist für alle da": ["Pussy", "Ich tu dir weh", "Haifisch"],
            "Zeit": ["Zeit", "Zick Zack", "Adieu"]
        },
        Metallica: {
            "Kill 'Em All": ["Hit the Lights", "The Four Horsemen", "Seek & Destroy"],
            "Ride the Lightning": ["Fight Fire with Fire", "Fade to Black", "Creeping Death"],
            "Master of Puppets": ["Battery", "Master of Puppets", "Welcome Home (Sanitarium)"],
            "...And Justice for All": ["Blackened", "One", "Harvester of Sorrow"],
            "Metallica (The Black Album)": ["Enter Sandman", "The Unforgiven", "Nothing Else Matters"],
            "Load": ["Ain't My Bitch", "Until It Sleeps", "King Nothing"],
            "Reload": ["Fuel", "The Memory Remains", "The Unforgiven II"]
        }
    };

    // Function to display albums
    function displayAlbums(artist) {
        startContainer.style.display = "none";
        answersContainer.innerHTML = "";

        const albums = Object.keys(albumsData[artist]);
        albums.forEach((album, index) => {
            const button = document.createElement("button");
            button.classList.add("answer");
            button.textContent = `${index + 1} ${album}`;
            button.addEventListener("click", () => displaySongs(artist, album));
            answersContainer.appendChild(button);
        });

        const backButton = document.createElement("button");
        backButton.classList.add("answer");
        backButton.textContent = "Назад";
        backButton.addEventListener("click", () => {
            startContainer.style.display = "block";
            answersContainer.innerHTML = "";
        });
        answersContainer.appendChild(backButton);

        mainContainer.style.display = "block";
    }

    // Function to display songs for a selected album
    function displaySongs(artist, album) {
        answersContainer.innerHTML = "";

        const songs = albumsData[artist][album];
        songs.forEach((song, index) => {
            const button = document.createElement("button");
            button.classList.add("answer");
            button.textContent = `${index + 1} ${song}`;
            button.addEventListener("click", () => playSong(song));
            answersContainer.appendChild(button);
        });

        const backButton = document.createElement("button");
        backButton.classList.add("answer");
        backButton.textContent = "Назад";
        backButton.addEventListener("click", () => displayAlbums(artist));
        answersContainer.appendChild(backButton);
    }

    // Function to play a song (placeholder)
    function playSong(song) {
        alert(`Now playing: ${song}`);
    }

    // Event listeners for artist buttons
    const rammsteinButton = document.querySelector(".start-btn.rammstein");
    if (rammsteinButton) {
        rammsteinButton.addEventListener("click", () => displayAlbums("Rammstein"));
    } else {
        console.error("Rammstein button not found in the DOM.");
    }

    const metallicaButton = document.querySelector(".start-btn.metallica");
    if (metallicaButton) {
        metallicaButton.addEventListener("click", () => displayAlbums("Metallica"));
    } else {
        console.error("Metallica button not found in the DOM.");
    }
});

document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement.classList.contains('answer')) {
    document.activeElement.click();
    e.preventDefault();
  }
});

const block = document.querySelector('.container-start');

document.addEventListener('mousemove', function(e) {
    let dx = e.clientX - window.innerWidth / 2;
    let dy = e.clientY - window.innerHeight / 2;

    let angleX= (dy / window.innerHeight) * 100;
    let angleY = (dx / window.innerWidth) * -100;

    block.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
});