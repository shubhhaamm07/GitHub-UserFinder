function getProfileData(username) {
    return fetch(`https://api.github.com/users/${username}`)
        .then((raw) => {
            if (!raw.ok) {
                throw new Error("User not found");
            }
            return raw.json();
        });
}

function getRepo(username) {
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
        .then((raw) => {
            if (!raw.ok) {
                throw new Error("Repos not found");
            }
            return raw.json();
        });
}

function decorateProfileData(details) {
    console.log(details);
    let data = `
      <img 
        id="avatar" 
        src="${details.avatar_url}" 
        alt="User Avatar" 
        class="w-28 h-28 rounded-full border-4 border-blue-500 mb-4"
      />
      <h2 id="name" class="text-2xl font-bold">${details.name || "No Name"}</h2>
      <p id="username" class="text-gray-400">@${details.login}</p>
      <p id="bio" class="mt-3 text-gray-300 text-sm">${details.bio || "No bio available"}</p>

      <div class="flex justify-center gap-8 mt-6">
        <div>
          <p id="repos" class="text-xl font-bold">${details.public_repos}</p>
          <p class="text-gray-400 text-sm">Repositories</p>
        </div>
        <div>
          <p id="followers" class="text-xl font-bold">${details.followers}</p>
          <p class="text-gray-400 text-sm">Followers</p>
        </div>
        <div>
          <p id="following" class="text-xl font-bold">${details.following}</p>
          <p class="text-gray-400 text-sm">Following</p>
        </div>
      </div>
      <a 
        id="profileLink" 
        href="${details.html_url}" 
        target="_blank" 
        class="mt-6 inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition duration-200"
      >
        View Profile
      </a>`;

    document.querySelector("#userInfo").innerHTML = data;
}

let searchBtn = document.querySelector(".search");
let usernameinp = document.querySelector(".usernameinp");

searchBtn.addEventListener("click", function (e) {
    e.preventDefault(); // prevent form reload
    let username = usernameinp.value.trim();
    if (username.length > 0) {
        getProfileData(username)
            .then((data) => {
                decorateProfileData(data);
            })
            .catch((err) => {
                alert(err.message);
            });
    } else {
        alert("Please enter a valid username");
    }
});
