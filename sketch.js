let meshRows;
let meshColumns;
let renderTrackMesh = false;
let tracksMatrix = null;
let trackPathObject;

async function loadTracks() {
    const response = await fetch("./trackPathObjects.json");
    trackPathObject = await response.json();
    // console.log(trackPathObject)
    const selector = document.getElementById("trackSelector");

    trackPathObject.tracks.forEach(track => {
        const option = document.createElement("option");
        option.value = track.name;
        option.textContent = `${track.name}`;
        selector.appendChild(option)
    })
}

window.addEventListener("load",loadTracks);

function loadSelectedTrack(){

    const selectedName = document.getElementById("trackSelector").value
    console.log("Selected Track:",selectedName);
    tracksMatrix = trackPathObject.tracks.find(track => track.name === selectedName);

    // Check the track in the console
    for (const step of tracksMatrix.trackPath) {
        console.log(
            `Row ${step.row}, Col ${step.col} -> ${step.direction}`
        );
    }
    renderTrackMesh = true;
};


function setup() {
    createCanvas(600, 800);
}

function draw() {

    if (renderTrackMesh) {
        console.log('Rendering Track Mesh')

        mesh = new TrackMesh(tracksMatrix);
        mesh.showMesh();
        mesh.layTrack();
        mesh.showCounts();

        noLoop();
    }
}