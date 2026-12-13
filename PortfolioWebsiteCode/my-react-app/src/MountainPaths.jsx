import { useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';

function MountainPaths() {
    const navigate = useNavigate();
    return (
    <>
        <section>
            <div>
            <h1>Mountain Paths</h1>
            <table>
                <tr>
                    <th><img src={`${import.meta.env.BASE_URL}AStarAndGreedy.png`} alt="A* vs Greedy on Utah Map" style={{width: '500px', height: 'auto'}}/></th>
                    <th><p>This project served as the final project for CMPT 306 (Algorithms) at Westminster University. 
                        For this assignment we had to find our own dataset, implement the Greedy algorithm (shown in Red)
                         to find the path on a mountain range that had the least elevation gain, and then visualize the 
                         results. In addition to those requirements, I also implemented A* (shown in Blue). I selected 
                         this project as a final because I enjoy skiing and being outdoors, and this gave me the opportunity 
                         to combine my interest in the outdoors with my passion for Computer Science. This project was challenging 
                         because it required not just an implementation of an algorithm, but also for me to source my own data, 
                         understand how to read that data, and decide how to visualize that data. I used effective problem solving 
                         as well as creativity when trying to figure out visualization. When I couldn’t find an effective 
                         preexisting visualization tool, I instead mapped the pixels of a topographic map image to the datapoints 
                         of my elevation map and then directly edited the pixel values for the correct path of the image and resaved 
                         it. </p></th>
                </tr>
            </table>
            </div>
        </section>
    </>
    )
}
export default MountainPaths