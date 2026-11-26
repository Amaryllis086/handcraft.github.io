const answerButton1 = document.getElementsByClassName('answer-button1');
const answerButton2 = document.getElementsByClassName('answer-button2');
const resultArea = document.getElementById('result-area');
const question1 = document.getElementById('question1');
const question2 = document.getElementById('question2');

const title = document.createElement('h3');
const description = document.createElement('p');

let answer1;
let answer2;

for(let i = 0; i < answerButton1.length; i++) {
  answerButton1[i].addEventListener('click', (event) => {
    answer1 = event.currentTarget.value;

    question1.style.display = 'none';
    question2.style.display = 'block';
   

 
  
})
 
};



for (let i = 0; i < answerButton2.length; i++) {

  answerButton2[i].addEventListener('click', (event) => {
    answer2 = event.currentTarget.value;

    question2.style.display = 'none';

  

    if (answer1 === 'A' && (answer2 === 'A' || answer2 === 'B')) {
    title.innerText = 'おすすめはフランス刺繍です！'
    description.innerText = '植物や動物など様々なモチーフをいろいろな技法で自由に表現できます！'
  } else if (answer1 === 'A' && (answer2 === 'C' || answer2 === 'D')) {
    title.innerText = 'おすすめはフランス刺繍やクロスステッチです！'
    description.innerHTML ='フランス刺繍：植物や動物など様々なモチーフをいろいろな技法で自由に表現できます！<br>クロスステッチ：ドット絵のような表現ができます！'
  } else if (answer1 === 'B') {
    title.innerText = 'おすすめはクロスステッチです！'
    description.innerText = 'ドット絵のような表現ができます！'
  } else if (answer1 === 'C') {
    title.innerText = 'おすすめは刺し子です！'
    description.innerText = '幾何学模様を描く、日本の伝統的な刺繍です！'
  } else if (answer1 === 'D'){
    title.innerText = 'まずはフランス刺繍、クロスステッチ、刺し子から選んでみませんか？'
    description.innerHTML = 'フランス刺繍：植物や動物など様々なモチーフをいろいろな技法で自由に表現できます！<br> クロスステッチ：ドット絵のような表現ができます！<br>刺し子：幾何学模様を描く、日本の伝統的な刺繍です！'
  }
    resultArea.appendChild(title);
    resultArea.appendChild(description);
 })




}





