import { useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
    return (
    <>
        <section>
            <div>
            <h1>Portfolio</h1>
            <table>
                <tr>
                    <th><img src={`${import.meta.env.BASE_URL}JackBrinkman.png`} alt="Jack Brinkman Picture" style={{height: '200px', width: 'auto'}}/></th>
                    <th><p>My name is Jack Brinkman, and I am graduating from Westminster University Spring of 2027 completing 
                    a double major in Computer Science and Business Analytics. My unique degree path has allowed me to build 
                    a strong technical foundation for approaching problems, as well as a foundation for picking which problems 
                    really matter from a business perspective. Most recently I have worked for Cortado Group, a go to market 
                    consulting firm, as an intern in their Innovation Team, and Intermountain Therapy Animals as a Business 
                    Analyst. Below you will find my resume, and the buttons on the nav bar will take you to some projects I am 
                    particularly proud of.</p></th>
                </tr>
            </table>
            <img src = {`${import.meta.env.BASE_URL}JackBrinkmanResume.png`} alt="Jack Brinkman's Resume" style={{width: '1000px', height: 'auto'}}/>
            </div>
        </section>
    </>
    )
}
export default Home
