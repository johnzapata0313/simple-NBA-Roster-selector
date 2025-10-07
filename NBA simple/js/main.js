    // used chat gpt to debug issue with https://app.balldontlie.io api
    const API_KEY = "2964b8ff-5dff-48a5-9dd0-50f4564dd5d4";
    const BASE_URL = "https://api.balldontlie.io/v1";

    const teamSelect = document.getElementById("teamSelect");
    const rosterList = document.getElementById("roster");
    const teamName = document.getElementById("teamName");

    // Load all teams
    fetch(`${BASE_URL}/teams`, {
      headers: {
        "Authorization": API_KEY
      }
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        data.data.forEach(team => {
          const option = document.createElement("option");
          option.value = team.id;
          option.textContent = team.full_name;
          teamSelect.appendChild(option);
        });
      })
      .catch(err => {
        console.error("Error fetching teams:", err);
        teamSelect.innerHTML = '<option>Error loading teams</option>';
      });

    // Fetch roster when a team is selected
    document.getElementById("getRoster").addEventListener("click", () => {
      const teamId = teamSelect.value;
      if (!teamId) {
        alert("Please select a team first!");
        return;
      }

      const selectedTeam = teamSelect.options[teamSelect.selectedIndex].text;
      teamName.textContent = `${selectedTeam} Roster`;
      rosterList.innerHTML = "";

      fetch(`${BASE_URL}/players?team_ids[]=${teamId}`, {
        headers: {
          "Authorization": API_KEY
        }
      })
        .then(res => {
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          return res.json();
        })
        .then(data => {
          if (!data.data.length) {
            rosterList.innerHTML = "<li>No players found for this team</li>";
            return;
          }

          data.data.forEach(player => {
            const li = document.createElement("li");
            li.textContent = `${player.first_name} ${player.last_name} — ${player.position || "N/A"}`;
            rosterList.appendChild(li);
          });
        })
        .catch(err => {
          console.error("Error fetching roster:", err);
          rosterList.innerHTML = "<li>Error fetching roster</li>";
        });
    });

// // document.querySelector('input').value
// const apiKey = '08d11e3ac9mshca6f371c8cae120p1568f3jsn8e3d68002bf6'

// document.querySelector('button').addEventListener('click', getPlayer)


// function getPlayer(){
//     // let input = document.querySelector('input').value 
//     // let inputText = document.querySelector('input').value

//    fetch("https://nba-api-free-data.p.rapidapi.com/nba-player-list?teamid=13", {
//   method: "GET",
//   headers: {
//     "X-RapidAPI-Host": "nba-api-free-data.p.rapidapi.com",
//     "X-RapidAPI-Key": apiKey
//   }
// })
//   .then(response => {
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//     return response.json();
//   })
//   .then(data => {
//     console.log("Data:", data);
//   })
//   .catch(err => {
//     console.error("Fetch error:", err);
//   })};
 
// fetch(url)
//         .then(res => res.json()) //parse response as JSON
//         .then(data => {
//             console.log(data)})}
//             document.querySelector('h2').innerText = data.title
            
//             if(data.media_type === 'other') {
//                 document.querySelector('video').src = data.hdurl
//             } else if (data.media_type === 'image') {
//                 document.querySelector('img').src = data.hdurl
//             }

//             document.querySelector('h3').innerText = data.explanation
//         })

// }
//     const url = 'https://nba-api-free-data.p.rapidapi.com/nba-player-list?teamid=13';
// const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '08d11e3ac9mshca6f371c8cae120p1568f3jsn8e3d68002bf6',
// 		'x-rapidapi-host': 'nba-api-free-data.p.rapidapi.com'
// 	}
// };

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }
// }

    //     const url = `https://nba-api-free-data.p.rapidapi.com/nba-player-list?teamid=13=&name=${input}`

//     fetch(url)
//         .then(res => res.json()) //parse response as JSON
//         .then(data => {
//             console.log(data)
//             document.querySelector('h2').innerText = data.title
            
//             if(data.media_type === 'other') {
//                 document.querySelector('video').src = data.hdurl
//             } else if (data.media_type === 'image') {
//                 document.querySelector('img').src = data.hdurl
//             }

//             document.querySelector('h3').innerText = data.explanation
//         })
// 
