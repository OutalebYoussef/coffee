import React from 'react';
import {coffeeLists, specialtyLists} from "../utils/index.jsx";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

function Cocktails(props) {
    useGSAP(() => {
        const parallaxTimeLine = gsap.timeline({
            scrollTrigger: {
                triggerType: "#coffees",
                start: 'top 30%',
                end: 'bottom 80%',
                scrub: true
            }
        })



    })

    return (
        <>
            <section id={"coffees"} className={'noisy'}>
                <img src="/images/coffee-left.png" alt="l-leaf" id={'c-left-leaf'}/>
                <img src="/images/coffee-right.png" alt="r-leaf" id={'c-right-leaf'}/>

                <div className={'list'}>
                    <div className={'popular'}>
                        <h2>Most popular coffees:</h2>
                        <ul>
                            {
                                coffeeLists.map((drink, index) => (
                                    <li key={index}>
                                        <div className={'md:me-28'}>
                                            <h3>{drink.name}</h3>
                                            <p>{drink.country} | {drink.detail}</p>
                                            <span>- {drink.price}</span>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className={'loved'}>
                        <h2>Most popular coffees:</h2>
                        <ul>
                            {
                                specialtyLists.map((drink, index) => (
                                    <li key={index}>
                                        <div className={'me-28'}>
                                            <h3>{drink.name}</h3>
                                            <p>{drink.country} | {drink.detail}</p>
                                            <span>- {drink.price}</span>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Cocktails;