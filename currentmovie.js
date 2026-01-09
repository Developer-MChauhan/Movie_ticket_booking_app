


const moviesList = [
  { movieName: "9:00 AM" },
  { movieName: "12:00 PM"},
  { movieName: "3:00 PM" },
   { movieName: "6:00 PM" }
];
const selectMovieEl = document.getElementById("selectMovie");

const allSeatCont = document.querySelectorAll("#seatCont .seat");
console.log(allSeatCont)

const selectedSeatsHolderEl = document.getElementById("selectedSeatsHolder");

const moviePriceEl = document.getElementById("moviePrice");

const cancelBtnEL = document.getElementById("cancelBtn");

const proceedBtnEl = document.getElementById("proceedBtn");

moviesList.forEach((movie) => {
  const optionEl = document.createElement("option");
  optionEl.innerHTML = `${movie.movieName} `;
  selectMovieEl.appendChild(optionEl);
});

selectMovieEl.addEventListener("input", (e) => {
 let movie = e.target.value;

  updatMovieName(movie);
  updatePrice(moviePrice, takenSeats.length);
});
//
let initialSeatValue = 0;
allSeatCont.forEach((seat) => {
  const attr = document.createAttribute("data-seatid");
  attr.value = ++initialSeatValue;
  seat.setAttributeNode(attr);
});

let seatContEl = document.querySelectorAll("#seatCont .seat:not(.occupied)");
//console.log(seatContEl);
let takenSeats = [];

seatContEl.forEach((seat) => {
  seat.addEventListener("click", (e) => {
    let isSelected = seat.classList.contains("selected");

    let seatId = JSON.parse(seat.dataset.seatid);

    if (!isSelected) {
      seat.classList.add("selected");
      takenSeats.push(seatId);
      takenSeats = [...new Set(takenSeats)];
    } else if (isSelected) {
      seat.classList.remove("selected");

      takenSeats = takenSeats.filter((seat) => {
        // console.log(seat,seatId)
        if (seat !== seatId) {
          return seat;
        }
      });
    }
    updateSeats();
    updatePrice(moviePrice, takenSeats.length);
  },{ once: true });
});

function updateSeats() {
  selectedSeatsHolderEl.innerHTML = ``;

  takenSeats.forEach((seat) => {
    const seatHolder = document.createElement("div");
    seatHolder.classList.add("selectedSeat");
    selectedSeatsHolderEl.appendChild(seatHolder);

    seatHolder.innerHTML = seat;
  });

  if (!takenSeats.length) {
    const spanEl = document.createElement("span");
    spanEl.classList.add("noSelected");
    spanEl.innerHTML = `NO SEAT SELECTED`;
    selectedSeatsHolderEl.appendChild(spanEl);
  }

  seatCount();
}

function seatCount() {
  const numberOfSeatEl = document.getElementById("numberOfSeat");
  numberOfSeatEl.innerHTML = takenSeats.length;
}

function updatMovieName(movieName, price) {
  const movieNameEl = document.getElementById("movieName");
  const moviePriceEl = document.getElementById("moviePrice");
  movieNameEl.innerHTML = movieName;
  moviePriceEl.innerHTML = `$ ${price}`;
  
}

function updatePrice(price, seats) {
  const totalPriceEl = document.getElementById("totalPrice");
  let total = seats * price;
  totalPriceEl.innerHTML = `$ ${total}`;
}

cancelBtn.addEventListener("click", (e) => {
  cancelSeats();
});

function cancelSeats() {
  takenSeats = [];
  seatContEl.forEach((seat) => {
    seat.classList.remove("selected");
  });
  updatePrice(0, 0);
  updateSeats();
}

// proceedBtnEl.addEventListener("click", (e) => {
//   if (takenSeats.length) {
//     alert("Yayy! Your Seats has been booked");
//     uncancelSeats();
//   } else {
//     alert("Oops no seat Selected");
//   }
// });

const proceedBtn = document.getElementById("proceedBtn");

proceedBtn.addEventListener("click", () => {
  if (!movieKey) {
    alert("Movie not found");
    return;
  }

  // redirect to next page with same movie
  window.location.href = `index.html?movie=${movieKey}`;
});

function uncancelSeats() {
  takenSeats = [];
  console.log(seatContEl);
  seatContEl.forEach((seat) => {
    if(seat.classList.contains("selected")){
      console.log(seat);
    seat.classList.remove("selected");
      seat.classList.add("seat")
    seat.classList.add("occupied");
    }
  });
  updatePrice(0, 0);
  updateSeats();
}

  //date options

const dateStrip = document.getElementById("dateStrip");
const dateText = document.getElementById("currentDate");

const DAYS_TO_SHOW = 5;
const today = new Date();

function formatDate(date) {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

for (let i = 0; i < DAYS_TO_SHOW; i++) {
  const date = new Date();
  date.setDate(today.getDate() + i);

  const day = date.toLocaleDateString("en-IN", { weekday: "short" });
  const dateNum = date.getDate();
  const month = date.toLocaleDateString("en-IN", { month: "short" });

  const card = document.createElement("div");
  card.classList.add("date-card");

  // DEFAULT: today selected
  if (i === 0) {
    card.classList.add("active");
    dateText.innerText = formatDate(date);
    localStorage.setItem("selectedDate", date.toISOString());
  }

  card.innerHTML = `
    <small>${day}</small>
    <strong>${dateNum}</strong>
    <small>${month}</small>
  `;

  card.addEventListener("click", () => {
    // remove old active
    document
      .querySelectorAll(".date-card")
      .forEach(d => d.classList.remove("active"));

    // add active to clicked
    card.classList.add("active");

    // update page date
    dateText.innerText = formatDate(date);

    // store selected date
    localStorage.setItem("selectedDate", date.toISOString());
  });

  dateStrip.appendChild(card);
}
