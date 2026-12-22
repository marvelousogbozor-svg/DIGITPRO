/*The change of mode (Dark/Light) */
const DM = document.getElementById("DM")
const LM = document.getElementById("LM")
const main = document.getElementById("main")
const cardintro = document.getElementById("cardIntro")

const cardArea = document.getElementById("cardArea")
cardArea.style.display = "none"


LM.style.display = "none"
DM.style.display = "block"
document.body.style.backgroundColor = "rgb(235, 235, 236)"

function ToDark(){
    DM.style.display = "none"
    LM.style.display = "block"
    document.body.style.backgroundColor = "rgb(40, 38, 38)"
    main.style.borderColor = "rgba(197, 197, 201, 1)"
    cardintro.style.color = "white"
}

function ToLight(){
    LM.style.display = "none"
    DM.style.display = "block"
    document.body.style.backgroundColor = "rgb(235, 235, 236)"
    main.style.borderColor = "rgba(197, 197, 201, 1)"
    cardintro.style.color = "black"
}


/*Lets get the party started*/



/*Getting the form(input) */
/*personal info */
const username = document.getElementById("username")
const bio = document.getElementById("bio")

/*contact info */
const email = document.getElementById("email")
const phoneno = document.getElementById("phoneno")
const whatsapp = document.getElementById("whatsapp")

/*Social media */
const facebook = document.getElementById("facebook")
const instagram = document.getElementById("instagram")
const tiktok = document.getElementById("tiktok")
const linkedin = document.getElementById("linkedin")
const x = document.getElementById("x")

/*Professional information */
const profession = document.getElementById("profession") 
const skill = document.getElementById("skill") 
const profach = document.getElementById("profach")


const form = document.getElementById("form")


/*card ids */
const nameShow = document.getElementById("nameDisplay")

const bioShow = document.getElementById("bioDisplay")

const professionShow = document.getElementById("professionDislplay")
const skillShow = document.getElementById("skillDisplay")
const achivementsShow = document.getElementById("achivementsDisplay")

const emailShow = document.getElementById("emailDisplay")
const phoneShow = document.getElementById("phoneDisplay")
const whatsappShow = document.getElementById("whatsappDisplay")

const facebookShow = document.getElementById("facebookDisplay")
const instagramShow = document.getElementById("instagramDisplay")
const linkedinShow = document.getElementById("linkedinDisplay")
const tiktokShow = document.getElementById("tiktokDisplay")
const xShow = document.getElementById("xDisplay")


const personal_info = document.querySelector(".personal_info")
const conclusion = document.querySelector(".conclusion")

function green() {
    personal_info.style.backgroundColor = "green"
    conclusion.style.backgroundColor = "green"
}

function blue() {
    personal_info.style.backgroundColor = "blue"
    conclusion.style.backgroundColor = "blue"
}

function black() {
    personal_info.style.backgroundColor = "black"
    conclusion.style.backgroundColor = "black"
}

function red() {
    personal_info.style.backgroundColor = "red"
    conclusion.style.backgroundColor = "red"
}

function purple() {
    personal_info.style.backgroundColor = "purple"
    conclusion.style.backgroundColor = "purple"
}

form.addEventListener("submit",function(event){
    event.preventDefault()
    alert("Creating...")
    setTimeout(() => {
        alert("Your profile card is ready\nScroll Down")
    }, 1000);
   
    
    cardArea.style.display = "flex"
    

    const profilePhoto = document.getElementById("profilePhoto")
    const profilepictureShow = document.getElementById("profilePictureDisplay")


    nameShow.textContent = (username.value).toUpperCase()

    bioShow.textContent = bio.value
    professionShow.textContent = profession.value
    skillShow.textContent = skill.value
    achivementsShow.textContent = profach.value

    emailShow.textContent = "Email: " + email.value
    phoneShow.textContent = "Phone: " + phoneno.value
    whatsappShow.textContent = "Whatsapp: " + whatsapp.value

    facebookShow.textContent = "Facebook: @" + facebook.value
    instagramShow.textContent = "Instagram: @" + instagram.value
    linkedinShow.textContent = "Linkedin: @" + linkedin.value
    tiktokShow.textContent = "Tiktok: @" + tiktok.value
    xShow.textContent = "X: @" + x.value

    
    profilepictureShow.src = URL.createObjectURL(profilePhoto.files[0])
    
})




/**this is ofr the download and share btn */

async function makeImage(){
    const card = document.getElementById("profileCard");
    const canvas = await html2canvas(card, {scale:2});
    return new Promise(resolve => canvas.toBlob(resolve, "image/png"));
}

document.getElementById("downloadBtn").addEventListener("click", async () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(await makeImage());
    link.download = "my-profile.png";
    link.click();
})

document.getElementById("shareBtn").addEventListener("click", async () => {
    const file = new File([await makeImage()], "my-profile.png", {type: "image/png"});

    if(navigator.canShare && navigator.canShare({files: [file]})){
        navigator.share({files:[file]}).catch(error => console.log(error))
    }else{
        alert("Sharing isn't supported here,\nPlease download the image instead")
    }
})