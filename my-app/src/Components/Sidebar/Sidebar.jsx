import React, { useContext, useState } from 'react'
import "./Sidebar.css"
import { assets } from "../../assets/assets"
import { Context } from '../../Context/Context';

const Sidebar = () => {

  const [extended, setextended] = useState(false);
  const { previousprompt } = useContext(Context);
 

  function handlemenu() {
    if (extended === false) {
      setextended(true)
    } else {
      setextended(false)
    }

  }


  return (
    <div className='sidebar'>

      <div className="top">

        <img onClick={handlemenu} className='menu' src={assets.menu_icon} alt='gtr' />

        <div className="newchart">
          <img src={assets.plus_icon} alt='gtr' />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended ?

          <div className="recent">

            <div className="recent-title">Recent</div>
            {
              previousprompt.map((item, index) => {
                return (
                  <div className="recent-entry" key={index}>
                    <img src={assets.message_icon} alt='gtr' />
                    <p>{item.slice(0, 18)}...</p>
                  </div>
                )
              })
            }


          </div>

          : null}


      </div>

      <div className="bottom">

        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt='gtr' />
          {extended ? <p>Help</p> : null}
        </div>

        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt='gtr' />
          {extended ? <p>Activity</p> : null}
        </div>

        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt='gtr' />
          {extended ? <p>Settings</p> : null}
        </div>


      </div>

    </div>
  )
}

export default Sidebar;
