import { useState } from "react";
import "./FlashcardComp.css"


const flashcards = [
    { question: "Start!!!", answer: "👇Click the arrow below to start going through your flashcards👇"},
    { question: "What is the name of the main character in Hollow Knight?", answer: "The Knight" },
    { question: "What currency is used in Hollow Knight?", answer: "Geo" },
    { question: "Who is the main protagonist in Hollow Knight: Silksong?", answer: "Hornet" },
    { question: "In Shovel Knight, what weapon does the hero use?", answer: "Shovel Blade" },
    { question: "What is the farming sim where you inherit your grandfather’s farm?", answer: "Stardew Valley" },
    { question: "Which game features a lamb starting a cult?", answer: "Cult of the Lamb" },
    { question: "In Celeste, who is the main character climbing the mountain?", answer: "Madeline" },
    { question: "Which game is known for permadeath and exploration of biomes with mutations?", answer: "Dead Cells" },
    { question: "In Undertale, who is the skeleton that loves making puns?", answer: "Sans" },
    { question: "What cat explores a cyberpunk city in Stray?", answer: "A nameless stray cat" },
    { question: "Which game features the character The Beheaded?", answer: "Dead Cells" },
    { question: "What kind of animal is the protagonist in Rain World?", answer: "Slugcat" },
    { question: "In Hades, who do you play as?", answer: "Zagreus" },
    { question: "Which indie RPG lets you capture monsters using cassette tapes?", answer: "Cassette Beasts" },
    { question: "In Stardew Valley, who is the wizard that lives in the tower?", answer: "Rasmodius" },
    { question: "In Shovel Knight, who leads the Order of No Quarter?", answer: "The Enchantress" },
    { question: "What is the name of Hollow Knight’s world?", answer: "Hallownest" },
    { question: "In Celeste, what is the name of Madeline’s darker self?", answer: "Badeline" },
    { question: "Which god helps Zagreus dash through obstacles in Hades?", answer: "Hermes" },
    { question: "What studio developed Stardew Valley?", answer: "ConcernedApe" }
];

function FlashcardComp() {
    const [numFlashcard, setFlashcardCount] = useState(20);
    const [currFlashcard, setFlashcardCurr] = useState(0);
    const [qOrA, setQOrA] = useState(true);

    function newFlashCard(){
        var current = currFlashcard;
        while(current === currFlashcard){
            current = Math.floor(Math.random() * numFlashcard) + 1;
        }
        setFlashcardCurr(current);
        setQOrA(true);
    }

    function flip(){
        setQOrA(!qOrA);
    }

    if(qOrA){
        var text = flashcards[currFlashcard].question;
    }else{
        var text = flashcards[currFlashcard].answer;
    }
    //var text = flashcards[currFlashcard].question;

    return (
    <div className="flashcardComp">
        <h2>Indie Game Lore!!!</h2>
        <p>🎮 Flip, guess, and uncover the secrets of indie worlds — one flashcard at a time!</p>
        <p>Number of flashcards: {numFlashcard}</p>
        <button className="flashcard" onClick={flip}>
            <p>{text}</p>
        </button>
        <button id="next" onClick={newFlashCard}>Next</button>
    </div>
    );
}

export default FlashcardComp;