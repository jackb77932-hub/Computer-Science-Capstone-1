import { useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';

function SpellingOnTheHighSeas() {
    const navigate = useNavigate();
    return (
    <>
        <section>
            <div>
            <h1>Spelling on the High Seas</h1>
            <table>
                <tr>
                    <th><img src={`${import.meta.env.BASE_URL}SpellingOnTheHighSeas1.jpeg`} alt="Spelling On The High Seas Demo Picture" style={{width: 'auto', height: '300px'}}/></th>
                    <th><img src={`${import.meta.env.BASE_URL}SpellingOnTheHighSeas2.jpeg`} alt="Spelling On The High Seas Demo Picture" style={{width: 'auto', height: '300px'}}/></th>
                </tr>
            </table>
            <p>
            This project was the semester-long project for CMPT 322 (Software Engineering) at Westminster University. 
            For this project, I was part of a team tasked with building either a spelling or math game with the target 
            audience age being students in 1st through 5th grade. This project was particularly interesting because it 
            forced my team to ask ourselves what features brought the most value to the target audience, rather than 
            what features we would most like to implement. This mindset helped us to find that our greatest value was 
            maximizing frontend features for students in the form of games and teachers in the form of informational 
            dashboards and individual student controls, rather than engineering a complex backend. This client's first 
            approach to software engineering paired with critical thinking about how to bring the most value to a client 
            led us to implement 4 games and a teacher dashboard. In addition, to make sure that students didn’t get left 
            behind, we implemented a feature that allowed class-wide game access limits (so older students couldn’t get 
            ahead by playing easy games and vice versa) as well as student specific lists. This approach will hopefully 
            prevent students from comparing themselves with their peers as everyone in a class would have access to the 
            same game, and word lists could change from student to student. 
            </p>
            </div>
        </section>
    </>
    )
}
export default SpellingOnTheHighSeas
