const ratingBtns = document.querySelectorAll("#rating-btn");
const submitBtn = document.getElementById("submit");
const rating = document.querySelector(".rating");
const thankYou = document.querySelector(".thank");
const updateRating = document.querySelector(".update span");

let selectRating ;

ratingBtns.forEach(button => {
   button.addEventListener('click' , () => {
        ratingBtns.forEach((r) => r.classList.remove('active'));
        button.classList.add('active');
        selectRating = button.textContent;
   });
});

submitBtn.addEventListener('click', () =>{
    if(!selectRating){
      alert('please rate us!');
      return;
    }
    rating.style.display = 'none';
    thankYou.style.display = 'flex';
    updateRating.textContent = selectRating;
});