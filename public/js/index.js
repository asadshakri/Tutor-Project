const backendUrl = "http://localhost:3000";

const startbtn=document.getElementById("startSession");
startbtn.addEventListener("click", async()=>{
    try{
        const createSession=await axios.post(`${backendUrl}/session/createSession`,{type:"admin"});

        if(createSession.status===201)
        {
            const studentLink=document.getElementById("studentLink");
            studentLink.innerText = createSession.data.userurl;
            studentLink.href = createSession.data.userurl;
        }

        document.getElementById("videoBox").style.display="block";
        startbtn.style.display="none";
    }
    catch(err)
    {
        console.error("Error creating session:",err);
    }

}

);

function changeVideo(quality) {
    const player = videojs('video');
    player.src({ src: quality, type: 'video/mp4' });
    player.play();
}