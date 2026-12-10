import {useState} from "react";

const namesBibl = ['React', 'Vue', 'express', 'bootstrap'];
const languages = [

    "JavaScript",

    "Python",

    "HTML",

    "C++",

    "C#",

     "PHP",

    "CSS",

    "TypeScript"

];
const correctAnswers = {
    answ1: 'React',
    answ2: ['JavaScript', 'Python', 'HTML', 'C++', 'C#', 'PHP', 'CSS', 'TypeScript'],
    answ3: 'JavaScript'
};
const Quiz = () => {
    
    const [answer1, setAnswer1] = useState('');
    const changeAnswer1 = (event) => { setAnswer1(event.target.value) };
    
    const [answer2, setAnswer2] = useState([]);
    const changeAnswer2 = (event) => {
        const value = event.target.value;
        const newArray = answer2.includes(value) ? answer2.filter(item => item !== value) : [...answer2, value];
        setAnswer2(newArray);
        };
    const [answer3, setAnswer3] = useState('');    
    const changeAnswer3 = (event) => { setAnswer3(event.target.value) };

    const [score, setScore] = useState(null)

    const showRadio = (item) => { <label key={item}>
        <input type='radio' name="question1" value={item} checked={item === answer1} onChange={changeAnswer1}/>
        </label> };

        //

        showCheckbox = (item) => { <label key={item}>
            <input type='checkbox' name="question2" value={item} checked={answer2.includes(item)} onChange={changeAnswer2}/>
            {item}
            </label> }

            //

            showOption = (item) => { <option key={item} value={item}>{item}</option> }

    const checkResult = () => {
        let result = 0;
        if (answer1 === correctAnswers.answ1) {result++}
        if (answer2.length === correctAnswers.answ2.length && answer2.every(item => correctAnswers.answ2.includes(item))) {result++}
        if (answer3 === correctAnswers.answ3) {result++}
        setScore(result)
    }
    return (
        <div>
            <fieldset>
                <legend>1. Question 1</legend>
                {
                    namesBibl.map(showRadio)
                }
            </fieldset>
            //
            <fieldset>
                <legend>2. Question 2</legend>
                {
                    languages.map(showCheckbox)
                }
            </fieldset>
            <fieldset>
                <legend>3. Question 3</legend>
                <select value={answer3} onChange={changeAnswer3}>
                    {
                        languages.map(showOption)
                    }
                </select>
            </fieldset>
            <button onClick={checkResult} >Result</button>
            {score!==null && <p>Your score is: {score}</p>}
        </div>
    );
}

export default Quiz;
