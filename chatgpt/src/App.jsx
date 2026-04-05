import { useState } from 'react'
import gptLogo from './assets/chatgpt.svg';
import addBtn from './assets/add-30.png';
import msgIcon from './assets/message.svg';
import home from './assets/home.svg';
import saved from './assets/bookmark.svg';
import rocket from './assets/rocket.svg';
import sendBtn from './assets/send.svg';
import userIcon from './assets/user-icon.png';
import gptImgLogo from './assets/chatgptLogo.svg';


import './App.css'

function App() {


  return (
    <div className="App">
      <div className="sideBar">
        <div className="upperSide">
          <div className="upperSideTop"><img src={gptLogo} alt="Logo" className="logo" /><span className="brand">chatgpt</span></div>
          <button className="midBtn"><img src={addBtn} alt="new chat" className="addBtn" />New Chat</button>
          <div className="upperSideBottom">
            <button className="query"><img src={msgIcon} alt="Query" />What is Programming?</button>
            
            <button className="query"><img src={msgIcon} alt="Query" />How to use an API?</button>
          </div>
        </div>

        <div className="lowerSide">
          <div className="listItems"><img src={home} alt="Home" className="listItemsImg" />Home</div>
          
          <div className="listItems"><img src={saved} alt="Saved" className="listItemsImg" />Saved</div>
          
          <div className="listItems"><img src={rocket} alt="Upgrade" className="listItemsImg" />Upgrade to pro</div>
        </div>
      </div>
      <div className="main">
        <div className="chats">
          <div className="chat">
            <img className="chatimg" src={userIcon} alt="" /><p className="txt">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio non exercitationem harum a nobis? Quam nemo deserunt facere id quas.</p>
          </div> 

          <div className="chat bot">
            <img className="chatimg" src={gptImgLogo} alt="" /><p className="txt">Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam repudiandae soluta corporis consequuntur ratione eligendi impedit, culpa ea sunt reiciendis aut deleniti ipsa totam quia rerum quam deserunt laborum. Consequuntur accusamus officiis sint illum expedita molestiae, esse laborum! Harum nemo placeat minima facilis nostrum! Ipsum deleniti quae ducimus expedita, autem consequatur! Qui repudiandae eum unde expedita sunt. Quaerat voluptatem maxime odit mollitia! Libero a enim tenetur? Nihil quasi eos, eveniet dolorum excepturi neque necessitatibus tempore atque asperiores adipisci amet facilis?Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio non exercitationem harum a nobis? Quam nemo deserunt facere id quas.</p>
          </div>     

        </div>
        <div className="chatFooter">
          <div className="inp">
            <input type="text" placeholder='Send a message' /><button className="send"><img src={sendBtn} alt="Send Button" /></button>
          </div>
          <p>ChatGPT can make mistakes. Check important info. See Cookie Preferences.</p>
        </div>
      </div>
    </div>
  )
}

export default App
