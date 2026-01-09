//new js functionality

  // 1. Movie data (you can add more movies later)
  const movies = {
    Kantara: {
      name: "Kantara",
      poster: "images/action.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    },
    Dhurandhar:{
      name: "Dhurandhar",
      poster: "images/dhurandar.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, 
    Holynight:{
      name: "Holy Night",
      poster: "images/holynight.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    },
     Anaconda:{
      name: "Anaconda",
      poster: "images/anaconda.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, 
    Avatar:{
      name: "Avatar",
      poster: "images/avatar.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, Hidden:{
      name: "Hidden",
      poster: "images/hidden.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, Conjuring:{
      name: "The Conjuring",
      poster: "images/conjuring.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    },Invisible:{
      name: "The Invisible Man",
      poster: "images/invisible.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, 1920:{
      name: "1920",
      poster: "images/1920.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }, Phoonk:{
      name: "Phoonk",
      poster: "images/phoonk.webp",
      ratings:"4.5",
      stars: "⭐⭐⭐⭐"
    }
  };

  // 2. Get movie name from URL
  const params = new URLSearchParams(window.location.search);
  const movieKey = params.get("movie");

  // 3. Show poster inside rightTopCont
   if (movies[movieKey]) {
  

    document.getElementById("movieDetails").innerHTML = `
      <img src="${movies[movieKey].poster}" 
           style="width:100%; border-radius:8px; margin-bottom:10px;">
      <h2 style="color:white;">${movies[movieKey].name}</h2> <div class="rating">
      <span class="stars">${movies[movieKey].stars}</span>
      <span style="color:white"; class="rating-value">${movies[movieKey].ratings}</span>
    </div>
    
    `;
  }