function showTab(tabId) {
    document.querySelectorAll('.tab-page').forEach(t => t.style.display = 'none');
    document.getElementById(tabId).style.display = 'block';
}
showTab('placedog');

function loadPlaceDog() {
    document.getElementById('placedogImg').src = `https://place.dog/420/350?rnd=${Math.random()}`;
}

function loadPlaceBear() {
    document.getElementById('placebearImg').src = `https://placebear.com/420/350?rnd=${Math.random()}`;
}

const DOG_API_KEY = "live_jbNv4elL4MkO2TLCmKDUpvCZsaYfKD8Ai4WWpb2suglVEuMtEEMYPIxsVHFFJmjAKEY";
function loadDogAPI() {
    fetch("https://api.thedogapi.com/v1/images/search", {
        headers: { "x-api-key": DOG_API_KEY }
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("dogapiImg").src = data[0].url;
    });
}

const CAT_API_KEY = "live_tm0p6jMCG0HV35ecUJcuK3LTQUvqMoAlYgg7HYYjrroOxGOrBNDRfyIMLAsNQqdNY";
function loadCatAPI() {
    fetch("https://api.thecatapi.com/v1/images/search", {
        headers: { "x-api-key": CAT_API_KEY }
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("catapiImg").src = data[0].url;
    });
}
