const answersBtn = document.querySelector('.answerings');
const questionSpace = document.querySelector('.question');
const nextBTN = document.querySelector('.nextBtn');
const playEl = document.querySelector('.Start');
const modalEL = document.querySelector('.show');
const context = document.querySelector('.writeUP');
const ctext = document.querySelector('.us');

const quiz = [
    {
   questions: "What is the First Day of the week?",
       answers: [
         {
          options: "Sunday",
          correct: false,
         
         },{
            options: "Monday",
            correct: true

         },{
            options: "Saturday",
            correct: false

         },{
           options: "Tuesday",
           correct: false
         }  
         ],
            correctAnswerEachQust: "Monday",
            positions: "1"
    },
    {
     questions: "Who is the founder of Microsoft?",
       answers: [
         {
          options: "Steve Jobs",
          correct: false

         },{
            options: "Elon Musk",
            correct: false

         },{
            options: "Mark Zuckerberg",
            correct: false

         },{
           options: "Bill Gates",
           correct: true
         } 
      ],

       correctAnswerEachQust: "Bill Gates",
       positions: "2"
         
    },
    {

     questions: "What planet is known as the Red planet?",
       answers: [
         {
          options: "Venus",
          correct: false

         },{
            options: "Mars",
            correct: true

         },{
            options: "Saturn",
            correct: false

         },{
           options: "Mercury",
           correct: false
         }
            
      ],
      correctAnswerEachQust: "Mars",
      positions: "3"   
    },
    {
     questions: "What year did Nigeria gain independence?",
       answers: [
         {
          options: "1957",
          correct: false

         },{
            options: "1963",
            correct: false

         },{
            options: "1960",
            correct: true

         },{
           options: "1965",
           correct: false

         }
            
         ],

         correctAnswerEachQust: "1960",
         positions: "4"
         
    },
    {
     questions: "What is the capital of France?",
       answers: [
         {
          options: "Rome",
          correct: false

         },{
            options: "Paris",
            correct: true

         },{
            options: "Berlin",
            correct: false

         },{
           options: "Madrid",
           correct: false

         }   
      ],

         correctAnswerEachQust: "Paris",
         positions: "5"
         
    },
    {

     questions: "How many continents are there in the world",
       answers: [
         {
          options: "6",
          correct: false
         },{
            options: "9",
            correct: false
         },{
            options: "8",
            correct: false
         },{
           options: "7",
           correct: true
         }
       ],

       correctAnswerEachQust: "7",
       positions: "6" 
    },{

        questions: "What is the Name of the Largest mammal on Earth?",
       answers: [
         {
          options: "Shark",
          correct: false
         },{
            options: "Ray fish",
            correct: false
         },{
            options: "Blue Wale",
            correct: true
         },{
           options: "Elephant",
           correct: false
         }
       ],

       correctAnswerEachQust: "Blue Wale",
       positions: "7" 


    },{

        questions: "What is the Hardest natural substance on Earth?",
       answers: [
         {
          options: "Daimond",
          correct: true
         },{
            options: "Granite",
            correct: false
         },{
            options: "Steel",
            correct: false
         },{
           options: "Sapphire",
           correct: false
         }
       ],

       correctAnswerEachQust: "Daimond",
       positions: "9" 
     
    },{
     
   questions: "How many bones are in human body?",
       answers: [
         {
          options: "306",
          correct: false
         },{
            options: "206",
            correct: true
         },{
            options: "150",
            correct: false
         },{
           options: "275",
           correct: false
         }
    ],

       correctAnswerEachQust: "206",
       positions: "10" 
     
    },{
        questions: "Which is the Largest Ocean?",
       answers: [
         {
          options: "Indian Ocean",
          correct: false
         },{
            options: "Arctic Ocean",
            correct: false
         },{
            options: "Atlantic Ocean",
            correct: false
         },{
           options: "Pacific Ocean",
           correct: true
         }
       ],

       correctAnswerEachQust: "Pacific Ocean",
       positions: "11" 
     
    }
];


const wrongAnswers = [];
const wrongAnswersOptions = [];
const correctAnswerEachQusts = [];

let currentIndex = 0;
let score = 0;
let countDown;
let hrs = 0;
let mins = 1;
let sec = 0;



function startQuiz(){
  currentIndex = 0;
  score = 0;

  showQuiz();

  setTimeout(() => {
   resetTimer();
}, );

}


function showQuiz(){
    reset();
    const quizQuestionNumber = quiz[currentIndex];
   
    questionSpace.textContent = `${currentIndex + 1}. ${quizQuestionNumber.questions}`;

    quizQuestionNumber.answers.forEach((answers)=>{

      const ansBtn = document.createElement("button");
      ansBtn.innerHTML = answers.options;
      ansBtn.classList.add('answers');

   ansBtn.addEventListener("click", ()=>{
      ansBtn.style.background = "red";
      nextBTN.textContent = 'Next';
      const correct = answers.correct;
      
       if(correct){
           score++;
           correctAnswerEachQusts.push({
           qust: quizQuestionNumber.questions,
           ans: answers.correct,
           options: answers.options
        })

       }else{
          wrongAnswers.push({
            qust: quizQuestionNumber.questions,
            ans: answers.correct,
            options: answers.options,
            correctAnswerEachQust: quizQuestionNumber.correctAnswerEachQust,
            position:  quizQuestionNumber.positions
          })
       }

       Array.from(answersBtn.children).forEach(clicking => {
        clicking.disabled = true;
       });
       
   })

nextBTN.textContent = 'Skip';
  answersBtn.appendChild(ansBtn);
  });
    
  nextBTN.style.display = "block";
 
}



const width = document.querySelector('.timeCountDown');
const timeDetails =  document.querySelector('.timeing');

timeDetails.innerHTML = `<p>Time Left. <span class="text">0${hrs}:0${mins}:0${sec}</span></p>`;

function resetTimer(){
  const width = document.querySelector('.timeCountDown');

  clearInterval(countDown);

  hrs = 0;
  sec = 60;
  
  countDown = setInterval(()=>{
   mins = 0;
   sec--;
  
  
  

  if(sec <= 0){
      mins = 0;
     clearInterval(countDown);
     showScorre(); 
  }
  
  width.style.width =  sec  + "%";
  timeDetails.innerHTML = `<p>Time Left. <span class="text">0${hrs}:0${mins}:${sec}</span></p>`;

}, 1000);


}


 function reset(){

    while(answersBtn.firstChild){
        answersBtn.removeChild(answersBtn.firstChild);
    }

 }


nextBTN.addEventListener("click", ()=>{
   
     currentIndex++;

    if(currentIndex < quiz.length){
          showQuiz();
    }else{
       showScorre();
       clearInterval(countDown);
    }
    
  })

  const displayResult = document.querySelector('.result');
  const displayCorrect = document.querySelector('.CorrectResult');


  function showScorre(){
    reset();

    questionSpace.textContent = `You Scored ${score} out of ${quiz.length}!!! Congratulations`;
    nextBTN.textContent = "Play Again";
    timeDetails.innerHTML = `<p>You Completed at:<span class="text">0${hrs}:0${mins}:${sec}</span></p>`;
    nextBTN.style.display = "block";
    nextBTN.style.margin = "-1em";
    nextBTN.addEventListener("click", ()=>{
      window.location.reload();
      //startQuiz();
      // showQuiz();
      // resetTimer(); 
    })

    document.querySelector('.Allresult').classList.remove('hide');
    
    wrongAnswers.forEach((ansss)=>{
      
       displayResult.innerHTML += `
         <fieldset class="borderthrough">
       <legend class="Corrected">Faild Qustion ${ansss.position}</legend>
       <div class="eachWrong">${ansss.qust}</div>
       <button class="Choices">${ansss.options} <span class="path">Wrong</span></button><br>
       <button class="Picks">${ansss.correctAnswerEachQust} <span class="Correction">Correct</span> </button>
       </fieldset>`;
    })
       correctAnswerEachQusts.forEach((corransss)=>{
       displayCorrect.innerHTML += `
       <fieldset class="borderthrough">
       <legend class="good">Correct</legend>
       <div class="eachWrong green">${corransss.qust}</div>
       <button class="Choices Rightpath">${corransss.options} <span class="Correction">Correct</span></button>
       </fieldset>`;
    })

  }
       


  modalEL.classList.remove("hiddeen");
  modalEL.classList.remove("trans");
  
  playEl.addEventListener("click", ()=>{
   //modalEL.classList.add("hiddeen");
   
    

   setTimeout(() => {
      startQuiz();
     
    }, 1010);


   setTimeout(() => {
       modalEL.classList.add("hiddeen");
       
    }, 1000);


   setTimeout(() => {
      ctext.textContent = " "
      context.textContent =  " ";
      modalEL.style.background = "white";
      playEl.textContent = " ";
       modalEL.style.width = "-" + sec + "%" ;
    }, 350);

 
     


})

  

  