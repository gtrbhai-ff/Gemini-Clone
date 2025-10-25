import React, { useContext } from 'react'
import "./Main.css"
import { assets } from '../../assets/assets';
import { Context } from '../../Context/Context';

function Main() {

    const { previousprompt,
        setpreviousprompt,
        onsent,
        setrecentprompt,
        recentprompt,
        showresult,
        loading,
        input,
        setinput,
        resultdata,
        setresultdata, } = useContext(Context);

    return (
        <div className='main'>

            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt='gtr' />
            </div>

            <div className="main-container">

                { !showresult ?
                    <>
                        <div className="greet">
                            <p><span>Hello, Dev.</span></p>
                            <p>How can I help you today ?</p>
                        </div>

                        <div className="cards">

                            <div className="card">
                                <p>Suggest beautiful places to see on an upcoming road trip</p>
                                <img src={assets.compass_icon} alt='gtr' />
                            </div>

                            <div className="card">
                                <p>Briefly summirize this concept : urban planning</p>
                                <img src={assets.bulb_icon} alt='gtr' />
                            </div>

                            <div className="card">
                                <p>Brainstrom team bonding activites for our work retreat</p>
                                <img src={assets.message_icon} alt='gtr' />
                            </div>

                            <div className="card">
                                <p>Improve the responsibility of the following code</p>
                                <img src={assets.code_icon} alt='gtr' />
                            </div>

                        </div>

                    </>
                    
                : <div className='result'>

                        <div className="result-title">
                            <img src={assets.user_icon} alt='gtr'/>
                            <p>{recentprompt}</p>
                        </div>

                        <div className="resultdata">

                            <img src={assets.gemini_icon} alt='gtr'/>
                            {loading ? 
                            <div className='loader'>
                                <hr/>
                                <hr/>
                                <hr/>
                            </div>
                            : <p className='ressultdata-p' dangerouslySetInnerHTML={{__html : resultdata}}></p>
                            }
                            
                        </div>

                    </div>
                    }



                <div className="main-bottom">

                    <div className="search-box">
                        <input onChange={(e) => setinput(e.target.value)} value={input} type='text' placeholder='Enter prompt here' />
                        <div>
                            <img src={assets.gallery_icon} alt='gtr' />
                            <img src={assets.mic_icon} alt='gtr' />
                            <img onClick={() => onsent()} src={assets.send_icon} alt='gtr' />
                        </div>
                    </div>
                    <p className='bottom-info'>
                        Gemini may dislay inaccurate info about people, inc
                        luding about photos, so double check it's responses
                        . Your privicy and Gemini app.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Main;
