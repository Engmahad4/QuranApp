// selectors 
let DisplayAllSurah = document.querySelector('.surah-grid'),
    Surah = document.querySelector('.surah'),
    DisplayReading = document.querySelector('.reading-container');




async function GetAllSurahInfo(url) {
    let response = await fetch(url);
    let res = await response.json();
    return res
}
async function DisplayAllSurahInfo() {
    let info = await GetAllSurahInfo('https://api.alquran.cloud/v1/quran');
    console.log(info.data);
    let surahs = "";
    info.data.surahs.forEach((surah, index) => {
        surahs += `
            <a href="surah.html?number=${surah.number}" class="surah" onclick="DisplaySurahAyahs(${surah.number})">
                <span>${surah.number}</span>
                <h3>${surah.englishName}</h3>
                <p>${surah.englishNameTranslation}</p>
            </a>
        `
    })
    DisplayAllSurah.innerHTML = surahs


}

if(DisplayAllSurah){

    DisplayAllSurahInfo()
}




async function DisplaySurahAyahs(currentSurahNumber) {

    let info = await GetAllSurahInfo(
        `https://api.alquran.cloud/v1/surah/${currentSurahNumber}/ar.alafasy`
    );

    let surah = info.data;

    let Ayahs = `
        <div class="reading-header">
            <h2>Surah ${surah.englishName} (${surah.numberOfAyahs} verses)</h2>
            <p>${surah.englishNameTranslation}</p>
        </div>

        <div class="reading-navigation">
            <a href="index.html">← Back</a>
            <span>Translations | Commentary</span>
        </div>
    `;

    surah.ayahs.forEach((ayah) => {

        Ayahs += `
            <div class="verse">

                <h3 class="verse-title">
                    ${surah.englishName} ${surah.number}:${ayah.numberInSurah}
                </h3>

                <p class="arabic">
                    ${ayah.text}
                </p>

                <div class="audio">

                    <audio id="audio-${ayah.numberInSurah}" preload="none">
                        <source src="${ayah.audio}" type="audio/mpeg">
                    </audio>

                    <button onclick="playAudio(${ayah.numberInSurah}, this)">
                        <i class="fa-solid fa-play"></i>
                    </button>

                </div>

            </div>
        `;
    });

    DisplayReading.innerHTML = Ayahs;
}





async function getUrlAndShowAyahs() {
    let params = new URLSearchParams(location.search);
    DisplaySurahAyahs(params.get('number'));
}
getUrlAndShowAyahs()





function playAudio(ayahNumber, button) {

    // Get the selected Ayah audio
    let audio = document.querySelector(`#audio-${ayahNumber}`);

    // Get the icon inside the clicked button
    let icon = button.querySelector('i');

    // If audio is playing, pause it
    if (!audio.paused) {

        audio.pause();

        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');

    } else {

        // Play selected Ayah
        audio.play();

        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');

        // When audio finishes, change icon back
        audio.onended = function () {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
        };
    }
}
    