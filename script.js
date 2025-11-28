let textInput= document.querySelector("#inputArea");
const searchBtn = document.querySelector(".searchBtn");
const profileImg = document.querySelector(".profileImage");
const username= document.querySelector(".profilename");
const profilename=document.querySelector(".username");
const profileBtn=document.querySelector(".profileBtn");
const heroSection=document.querySelector(".hero-section");
const url="https://api.github.com/users";

const generateProfile = (profile)=>{
    return`
                <div class="header">
                <div class="profile">
                    <img class="profileImage" src="${profile.avatar_url}" alt="profile picture">
                    <div class="username1">
                        <h1 class="username">${profile.name}</h1>
                        <p class="profilename">${profile.login}</p>
                    </div>
                </div>
                <div class="profile-link">
                    <a href="${profile.html_url}">
                    <button type="submit" class="profileBtn"traget="_blank"> Check Profile</button>
                    </a>
                </div>
            </div>
            <main class="main-section">
                    <div class="info">
                       <h1>About</h1>
                       <p>${profile.bio} </p>
                    </div>
                    <div class="fanfollowing">
                        <div class="followers count">
                            <h1>followers</h1>
                            <p>${profile.followers}</p>
                        </div>
                         <div class="following count">
                            <h1>Followings</h1>
                            <p>${profile.following}</p>
                        </div>
                         <div class="repo count">
                            <h1>Repo</h1>
                            <p>${profile.public_repos}</p>
                        </div>
                    </div>
                    
         
                   </main>
    `
}
const h3=document.createElement("h3");
const loding=()=>{
    
    h3.className="loding";
    h3.innerText="Loding.....";
    heroSection.appendChild(h3);
}
const notfound=()=>{
    h3.className="notfound";
    h3.innerText="Please enter Valid Username";
    heroSection.appendChild(h3);
}

const fetchProfile = async()=>{
    loding();
    const usernames= textInput.value;
    try {
        const result= await fetch(`${url}/${usernames}`);
        const data = await result.json();
        if (data.bio) {            
            heroSection.innerHTML=generateProfile(data);
            textInput.value="";  
            textInput.focus;
        }
        else if(usernames==""){
            alert("Please enter UserName");
        }
         else {
            heroSection.innerHTML="";
            notfound();
            textInput.value="";  
            textInput.focus;            
        }      
    } catch (error) {
        console.log("error 404 page not found :",error);
        
    }
}

searchBtn.addEventListener("click",fetchProfile);