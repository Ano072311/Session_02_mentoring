// ფილმი.
const cinemaName="Kino 10X";
const movieName="Space Crystal";
const hallNumber=3;
const startTime="19:30";
//დაბეჭდავს კინოთეატრის,ფილმის,დარბაზის და დროის ინფორმაციას.
console.log("Cinema: "+ cinemaName+ ", Movie: "+ movieName + ", Hall: " + hallNumber + ", Time: " + startTime+ ".");

//მაყურებელი.
const guestName="ანა";
let rowNumber=5;
let seatNumber= 12;
let ticketPrice= 15;
let isVip= false;
// დაბეჭდავს სრულ ბილეთს template literal-ით.
console.log(`===== Kino 10X =====
  Movie: ${movieName}
  Hall: ${hallNumber} | Time: ${startTime}
  Guest: ${guestName}
  Seat: row ${rowNumber}, seat ${seatNumber}
  Price: ${ticketPrice} GEL
  VIP: ${isVip} 
  ====================`) ;

  // 4 ტიპი: movieName --> string; hallNumber-->number; startTime-->string; isVip --> boolean;
  console.log(typeof movieName,typeof hallNumber,typeof startTime,typeof isVip );

  // ადგილების გაცვლა 
  let friendsSeatNumber= 13;

  const temp= seatNumber;
  seatNumber=friendsSeatNumber;
  friendsSeatNumber= temp;
//დაიბეჭდება გაცვლილი ადგილები;
console.log (`Your seat: ${seatNumber} , Friend's seat: ${friendsSeatNumber}`);

// isVip და ticketPrice ცვლადები let-ით არის შექმნილი და მნიშვნელობის შეცვლა შეიძლება.

isVip=true;
ticketPrice=ticketPrice+10;
// ticket afterupgrade

 console.log(`--- after upgrade ---
  ===== Kino 10X =====
  Movie: ${movieName}
  Hall: ${hallNumber} | Time: ${startTime}
  Guest: ${guestName}
  Seat: row ${rowNumber}, seat ${seatNumber}
  Price: ${ticketPrice} GEL
  VIP: ${isVip} 
  ====================`);

// ჯგუფური შეკვეთა (ბონუსი)
   const friendTicketPrice= 15;
   const groupTotal= ticketPrice + friendTicketPrice + friendTicketPrice;
// დაბეჭდავს სამივე ბილეთის ჯამს
   console.log(`Group total: ${groupTotal} GEL`);






