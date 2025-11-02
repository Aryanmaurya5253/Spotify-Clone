console.log("lets write js");

async function getsongs() {
  let a = await fetch("");
  let response = await a.text();
  console.log(response);
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");

  let songs = [];
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("/songs")[1]);
    }
  }
  return songs;
}

async function main() {
  // get the list of all the songs
  let songs = await getsongs();    // ✅ Await it properly
  console.log(songs);
  
 let songul= document.querySelector(".songlist").getElementsByTagName("ul")[0]
for (const song of songs) {
    songul.innerHTML=songul.innerHTML + `<li>${song.replaceAll("%20"," ")}</li>`;
}


  // play the first song
  var audio = new Audio(songs[0]);   // ✅ Use actual URL
  audio.play();

  // Listen when metadata is loaded to get duration
  audio.addEventListener("loadedmetadata", () => {
    let duration = audio.duration;
    console.log(duration, audio.currentSrc, audio.currentTime);
    // duration now holds length of audio clip (in seconds)
  });
}

main();
