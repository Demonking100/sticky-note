const addbtn = document.getElementById("add-btn")
const impnotes = document.getElementById("notes-grid")
const myColors = ["#ffeb3b", "#ff9800", "#ff5722", "#4caf50", "#00bcd4", "#e91e63"];

addbtn.addEventListener('click', ()=>{
    console.log("button clicked");
    const newnote = document.createElement("div");
     newnote.classList.add('sticky-note');
     newnote.innerHTML = `<textarea class="note-text" placeholder="enterrrrrr"></textarea>`
     const randomcolor = myColors[Math.floor(Math.random() * myColors.length)];
     
     newnote.style.backgroundColor = randomcolor;
     impnotes.appendChild(newnote);
})
