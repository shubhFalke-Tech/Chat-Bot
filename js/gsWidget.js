class ChatBot extends HTMLElement{constructor(){super();this.attachShadow({mode:'open'});this.isOpen=false;this.custId = 11;this.accessKey = 'gear1sa_y_te1st';}
static get observedAttributes(){return['styles'];}
connectedCallback(){this.render();this.style.display='none';//this.userScrolled = false;
setTimeout(() => {this.setupEventListeners();});}
openChat(){const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');chatResponseContainer.innerHTML = '';this.style.display='flex';document.documentElement.style.overflow = 'hidden';this.isOpen=true;sessionStorage.clear();this.hideSaveConversation();this.showCenterText();}
closeChat(){this.style.display='none';document.documentElement.style.overflow = '';this.isOpen=false;}
render(){this.shadowRoot.innerHTML = `
   <style> 
      * {box-sizing: border-box;}:host {inset: 0;background-color: #fff;color: #0d0d0d;position: fixed;z-index: 1059;font-size: 0.875rem;line-height: 1.42;font-weight: 400;top: 0;left: 0;width: 100%;height: 100vh;height: 100dvh;min-height: -webkit-fill-available;overflow-x: hidden;overflow-y: hidden;align-items: center;overflow-wrap: break-word;padding-bottom: env(safe-area-inset-bottom);touch-action: manipulation;}h1 {font-size: 1.475rem;line-height: 1.32;}h2 {font-size: 1.25rem;line-height: 1.28;}h3 {font-size: 1.125rem;line-height: 1.24;}p {margin-bottom: .5em;margin-top: 0em;}.chat-container {width: 100%;height: 100%;margin: 0;padding: 1.5rem 0.8rem;display: flex;flex-direction: column;}.hero {position: relative;}.header {display: flex;align-items: center;justify-content: space-between;line-height: normal;}.HeroHeading {font-size: 1rem;line-height: 2.25rem;font-weight: 600;}.close-logo img {width: 95px;height: auto;object-fit: contain;}.scrollResponse {min-height: 35vh;max-height: 84vh;overflow-y: scroll;overflow-x: hidden;padding-bottom: 20px;}.scrollResponse::-webkit-scrollbar-thumb {background: #555655;border-radius: 20px }.scrollResponse::-webkit-scrollbar {-webkit-appearance: none;width: 5px;}.scrollResponse::-webkit-scrollbar-track {box-shadow: inset 0 0 1px grey;border-radius: 20px }.PreDefinedQuestions {background-color: #EAEAEA;border-radius: 12px;padding: 10px 10px 0;}.loader {display: none;width: 100%;height: 2px;position: absolute;background: linear-gradient(90deg, #0000, black) left -50px top 0/50px 20px no-repeat #d1d1d1;animation: l2 1.5s infinite cubic-bezier(0.4, 0, 1, 1);top: -5px;}@keyframes l2 {100% {background-position: right -50px top 0 }}.search-wrapper {align-items: center;position: sticky;bottom: 0;left: 0;display: inline-flex;padding: 0.8rem 0 0 0;justify-content: center;z-index: 10;width: 100%;background: #fff;}.inputBox {display: inline-block;width: 100%;color: #000;border-radius: 28px;border: 1px solid #0d0d0d1c;padding: 0.8rem 1rem;box-shadow: 0px 4px 4px 0px #0000000a, 0px 0px 1px 0px #0000009e;}.search-wrapper input {font-family: inherit;padding: 5px 0px 5px 2px;width: 100%;color: #000;background: transparent;border-radius: 1rem;margin: 0 0 8px;font-size: 1.1rem;line-height: 24px;border: none;}.search-wrapper input:focus-visible {outline: none;}.search-wrapper button {align-self: center;border: 0;padding: 0;cursor: pointer;height: 30px;width: 30px;color: #fff;background: #0f100f;border-radius: 50%;}.send-button img {margin-top: 4px;}.chat-message {display: flex;position: relative;}.chat-avatar {width: 25px;height: 25px;font-weight: 500;color: #fff;background-color: #1e2e33;border-radius: 50%;display: flex;justify-content: center;align-items: center;overflow: hidden;padding-bottom: 1px;}.chat-avatar img {width: 100%;height: 100%;object-fit: cover;}.chat-message-content {max-width: calc(100% - 30px);padding: 5px 10px;width: 100%;}.chat-message-user, .chat-message-bot {width: 100%;padding: 0.5rem 0 0 0;}.chat-message-content-username span {font-weight: 400;display: contents;margin: 0;}.chat-message-content-username {font-weight: 600;margin-top: -6px;}.slider-wrapper {position: relative;}.slider-container {display: flex;overflow-x: auto;gap: 10px;padding: 10px;margin: 0 2%;}.slider-container::-webkit-scrollbar-thumb {background: #fff;border-radius: 5px }.slider-container::-webkit-scrollbar {-webkit-appearance: none;width: 1px;}.slider-container::-webkit-scrollbar-track {box-shadow: inset 0 0 1px white;border-radius: 5px }.slider-button {display: none }.cardProduct {display: inline-flex;}.cardProduct a {font-size: 0.8rem;color: #1f1f1f;border-radius: 4px;text-transform: capitalize;text-decoration: none;box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);padding: 0.6rem;}.cardProduct img {height: 160px;border-radius: 4px 4px 0 0;background: linear-gradient(90deg, #0000 33%, #0000001f 50%, #0001 66%) #ffffff;background-size: 300% 100%;object-fit: contain;}.cardProduct img, .cardProduct .proTitle {width: 160px;max-width: 160px;}.cardProduct .proTitle {padding: 2px 0;min-height: 42px;overflow: hidden;text-overflow: ellipsis;word-break: break-word;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;font-weight: 600;}.cardProduct .proPrice {min-height: 27px;padding: 2px 0;}.brandName {min-height: 27px;padding: 2px 0;color: #8f96a3;font-weight: 600;}.cardProduct:hover {transform: translateY(-5px);}.cardProduct a:hover .proTitle {text-decoration: underline;}.proBold {display: block;font-weight: 600;}.streamBold, b {font-weight: 600;}.scrollToDivBottom {padding: 4px }.toast {position: fixed;left: 50%;bottom: 0;transform: translateX(-50%) !important;border-radius: 12px;padding: 1rem;background: #000000;min-width: 350px;color: #ffffff;z-index: 1090;margin-bottom: 1rem;display: none;}.questionSet {font-family: inherit;color: #000;background: whitesmoke;cursor: pointer;border-radius: 12px;display: flex;flex-direction: row;align-items: center;justify-content: space-between;padding: 0.4em 0.5rem 0.5rem 0.7rem;margin-top: 8px;border: 0;font-size: 0.9rem;text-align: start;}.questionSet span {padding-left: 3px;}.questionSet img {border-radius: 50%;cursor: pointer;box-shadow: 3px 3px 5px rgba(0, 0, 0, .2), -3px -3px 5px hsla(0, 0%, 100%, .7);padding: 5px;margin-right: 2px;width: 25px;height: 25px;}.btn-saveConv {background: whitesmoke !important;float: inline-end;margin-right: 1rem;}.send-button, .stop-button {float: inline-end;}.btn-saveConv img {width: 32px;border: 1px solid rgba(165 165 165);border-radius: 50%;padding: 4px;}.marProduct {display: block;margin: 20px 0 10px 0;}.stop-button {display: none;background: #fff !important;}.scrollToBottomResponse {display: none;position: absolute;bottom: 115px;margin: 0 48%;padding-bottom: 1%;z-index: 1;}.scrollToBottomResponse img {padding: 0.5rem;background-color: #fff;border-radius: 50%;box-shadow: 0 .125rem 1rem 1px rgb(0 0 0 / 21%);width: 30px;}h1, h2, h3, h4, h5 {display: inline;font-weight: 600;margin-bottom: .5em;margin-top: 3rem;}.articleCard {display: grid;padding: 0px 5px 12px 0px;margin: 0 35px;}.articleCard a {font-size: 0.8rem;font-weight: 600;color: #000000;border-radius: 12px;text-transform: capitalize;text-decoration: none;box-shadow: 0 .25rem .3rem rgba(0, 0, 0, .075);background-color: white;}.articleCard .proDesc {font-size: 0.9rem;color: #2f3237;font-weight: 400;overflow: hidden;text-overflow: ellipsis;word-break: break-word;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;}.articleCard .proTitle {overflow: hidden;text-overflow: ellipsis;word-break: break-word;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;padding-top: 8px;}.articleCard .btn {display: inline-block;margin-top: 0.3rem;padding: 2px 0 6px 1px;font-weight: 400;color: #0d6efd;float: left;text-decoration-line: underline;}.articleCard .proPrice {display: inline-block;padding: 0px 2px 0 0;margin-top: 0.4rem;float: left;font-weight: 600;margin-left: 0.2rem;}.articleCard img {background: linear-gradient(90deg, #0000 33%, #0000001f 50%, #0001 66%) #ffffff;background-size: 300% 100%;height: 100%;object-fit: cover;float: left;border-radius: 8px 0 0 8px;margin-right: 8px;}.articleCard:hover {transform: translateY(-5px);}.articleCard br {display: block;}.marQuestion {margin: 10px 25px;}.statementMar {margin: 0 }.chat-debug {color: tomato;}.chat-hide {background-color: transparent;}.close-logo, .clearConver {background-color: transparent;border: 0;cursor: pointer;}.centerText {position: absolute;text-align: center;width: 92%;top: 25vh;font-size: 1.2rem;line-height: 1.2;margin: 3rem 0;}@media all and (min-width:768px) {.scrollResponse {min-height: 35vh;max-height: 80vh;}.search-wrapper {padding: 0.8% 18% 0;}.search-wrapper input {width: 100%;}.hero {padding: 0.5% 18%;}.questionSet {width: 95%;}.cardProduct img, .cardProduct .proTitle {width: 180px;max-width: 180px;}.slider-button {color: #70757a;background: #fff;border: 1px solid #dadce0;display: block;position: absolute;z-index: 2;top: 50%;transform: translateY(-50%);cursor: pointer;height: 36px;width: 36px;border-radius: 50%;}.loader {width: 65%;}.pre-button {left: 10px;}.next-button {right: 10px;}h1 {font-size: 1.5rem;line-height: 1.2;}h2 {font-size: 1.25rem;line-height: 1.33333;}h3 {font-size: 1.125rem;line-height: 1.55556;}h4 {font-size: 1.15rem;line-height: 1.55556;}h5 {font-size: 1.025rem;line-height: 1.55556;}:host {font-size: 1rem;line-height: 1.45;}.centerText {font-size: 1.8rem;}}
   </style>

   <div class="chat-container">
      <header class="header">
         <button class="close-logo" aria-label="Close">
            <img src="img/gearsay-header-brand.png?v=2" loading="lazy" alt="logo">
         </button>
         <button class="clearConver" @click="clearConver" aria-label="New conversation">
            <img src="img/edit.png?v=4" loading="lazy" alt="New conversation" width="25">
         </button>
      </header>
      <div class="centerText">What's your goal?</div>
      <main class="hero scrollResponse">
         
      </main>
      <footer class="search-wrapper">
         <button class="scrollToBottomResponse" @click="scrollToBottom()">
            <img src="img/downArrow.png?v=2" alt="scrollToBottom">
         </button>
         <div class="loader"></div>
         <div class="inputBox">
            <input type="text" id="hideInput" placeholder="Ask anything" maxlength="2400" enterkeyhint="search" tabindex="0">
            <button type="button" class="send-button"><img src="img/arrowUp.png?v=2" alt="send-button"></button>
            <button type="button" class="stop-button" onclick="stopButton()"><img src="img/stop.png?v=2" alt="stop-button"></button>
            <button class="btn-saveConv" aria-label="Save conversation">
               <img src="img/gridWishlist.png">
            </button>
         </div>
      </footer>
      <!--div class="scrollToDivBottom"></div-->
   </div>
   <div class="toast">Please enter a prompt.</div>
   `;
}

setupEventListeners(){
   const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
   const sendButton=this.shadowRoot.querySelector('.send-button');
   const input=this.shadowRoot.querySelector('input');

   const closeIcon=this.shadowRoot.querySelector('.close-logo');
      closeIcon.addEventListener('click',()=>{this.closeChatAbort();
   });

   const buttons=this.shadowRoot.querySelectorAll('.questionSet');
      buttons.forEach(button=>{button.addEventListener('click',()=>{
         this.sendButtonQuestion(button.value);
      });
   });

   //send button from input filed 
   sendButton.addEventListener('click',()=>{const message=input.value.trim();
      if(!message){
         this.showToast('Please enter a prompt.');
         setTimeout(() => {
            this.hideToast();
         }, 3000);
         return;
      }
      this.displayUserMessage(message);
      this.sendMessage(message);
      this.showLoader();
      this.hideScroll();
      input.value='';
   });

   input.addEventListener('keydown',(event)=>{
      if(event.key==='Enter'){
         sendButton.disabled = false;
         const message=input.value.trim();
         if(!message){
            this.showToast('Please enter a prompt.');
            setTimeout(() => {
               this.hideToast();
            }, 3000);
            return;
         }
         this.displayUserMessage(message);
         this.sendMessage(message);
         this.showLoader();
         this.hideScroll();
         input.value='';
      }
   });

   const stopButton=this.shadowRoot.querySelector('.stop-button');
   stopButton.addEventListener('click', () => {
      this.stopButton();
   });

   const scroll=this.shadowRoot.querySelector('.scrollToBottomResponse');
      scroll.addEventListener('click',()=>{
      this.scrollToBottom();
   });

   //when user click in input filed unhide send button
   input.addEventListener('focus', () => {
      const searchWrapper = this.shadowRoot.querySelector('.search-wrapper');
      sendButton.style.opacity = '1';
      scroll.style.display = 'none';
      setTimeout(() => {
       input.scrollIntoView({
         behavior: 'smooth',
         block: 'center'
       });
     }, 300);
   });

   //when user click in input filed hide send button
   input.addEventListener('blur', () => {
      const searchWrapper = this.shadowRoot.querySelector('.search-wrapper');
      sendButton.style.opacity = '0.2';
      scroll.style.display = 'inline-flex';
   });

   //scroll hide when bottom position
   chatResponseContainer.addEventListener('scroll', () => {
      const { scrollTop, scrollHeight, clientHeight } = chatResponseContainer;
      const bottomThreshold = 20;
      if (scrollHeight - scrollTop <= clientHeight + bottomThreshold) {
         this.userScrolled = false;
         this.hideScroll();
      } else {
         this.userScrolled = true;
         this.showScroll();
      }
   });

   const clearConver=this.shadowRoot.querySelector('.clearConver');
      clearConver.addEventListener('click',()=>{
      this.clearConver();
   });

   const btnSaveConvList = this.shadowRoot.querySelectorAll('.btn-saveConv');
   btnSaveConvList.forEach(btnSaveConv => {
      btnSaveConv.addEventListener('click', () => {
         let UsersessionID = sessionStorage.getItem('UsersessionID');
         //console.log(UsersessionID);
         if(UsersessionID){
            this.openLoginModelForSaveChat(UsersessionID);
         }
      });
   });

}

//send msg for create new conversation
async sendMessage(message){
   //Remove %20 from input 
   const encodedMessage = encodeURIComponent(message);
   const decodedMessage = decodeURIComponent(encodedMessage);
   //console.log(encodedMessage);
   try{
      this.hideCenterText();
      this.showLoader();
      this.hideSaveConversation();
      let url1 ='/GSGPT/conversation/createConversation';
      //let url1 ='http://localhost:9292/GSGPT/conversation/projects/16196/createConversationJS';
      console.log("out of session  URL  ========>>>>>", url1);
      console.log("session length  ========>>>>>", sessionStorage.length);
      if(sessionStorage.length > 0){
         let UsersessionID = sessionStorage.getItem('UsersessionID');
         if (UsersessionID){
         url1 =`/GSGPT/conversation/sendMessage/sessionId/${UsersessionID}`;
         console.log("In Session URL  ========>>>>>", url1);
         }
         //url1 =`http://localhost:9292/GSGPT/conversation/projects/16196/sendMessageJS/sessionId/${UsersessionID}`;
         //console.log("In Session ========>>>>>",UsersessionID);
         console.log("In Session URL  ========>>>>>", url1);
      }
      const response = await fetch( url1,{
         method:'POST',
         headers:{'Content-Type':'application/json',},
         body:JSON.stringify({prompt:decodedMessage,custId:this.custId,customerAccessKey:this.accessKey,})
      });
      const reader=response.body?.pipeThrough(new TextDecoderStream()).getReader();
      let eventData='';
      while(true){
         const{done,value}=await reader?.read();
         if(done){break;}
         eventData=value;
         //console.log("====>Straem Start====>>>");
         console.log(eventData);
         //console.log("====Stream >End====>>>>");
         const events=eventData.split('\n\n');
         //console.log("Events after split ==>",events);
         for(const event of events){
            // if(!event.startsWith('event:')){continue;}
            //const match=/event:(\S+)\s+data:(.+)$/.exec(event);
            let match
            if (event.startsWith('event:')) {
               match = /event:(\S+)\s+data:(.+)$/.exec(event);
               //console.log("====+============After Removing event and data====Stream"); 
               //console.log("Match ========>",match);
            }
            else {
               match = [];
               match.push(event);
               match.push("progress");
               match.push(event);
               //console.log("Match===>After Push");
               //console.log("Match ========>",match);
            }
            if(match&&match.length===3){
               const eventName=match[1].trim();
               const eventData=match[2].trim();
               if(eventName==='start'){
                  const jsonMatch = /(\{.+\})/.exec(eventData);
                  if (jsonMatch && jsonMatch.length === 2) {
                     const jsonData = JSON.parse(jsonMatch[1]);
                     if(jsonData.type==='session_id'){
                        const sessionId=jsonData.session_id;
                        sessionStorage.setItem('UsersessionID',sessionId);
                        console.log('Start Session ID:',sessionId);
                     }
                  }
               }
               else if(eventName==='progress'){
                  const jsonMatch=/(\{.+\})/.exec(eventData);
                  if(jsonMatch&&jsonMatch.length===2){
                     const jsonData=JSON.parse(jsonMatch[1]);
                     const status=jsonData.status;
                     this.statusValue(status);
                     let message=jsonData.message;
                     this.showStopButton();
                     if(jsonData.type==='wordLink'){
                        //console.log("InWordlink ========>");
                        let productId=jsonData.productId;
                        this.displayBotProduct(message, productId);
                     }
                     else if(jsonData.type==='debug'){
                        //console.log("Indebug ========>");
                        this.displayDebugMessage(message);
                     }
                     else if(jsonData.type==='blogLink'){
                        //console.log("InblogLink ========>");
                        let blogId=jsonData.blogId;
                        this.displayBotArticle(message, blogId);
                     }
                     else if(jsonData.type==='questionHeading'){
                        //console.log("InQuestionHeading ========>");
                        this.displayQuestionHeading(message);
                     }
                     else if(jsonData.type==='questions'){
                        //console.log("InQuestion ========>");
                        let questionId=jsonData.questionId;
                        this.displayQuestions(message, questionId);
                     }
                     else{
                        if (message){
                           await this.delay(60);
                           this.displayBotMessage(message);
                        }
                     }
                     //console.log('Progress Message====>>>>>:',message);
                  }
               }else if(eventName==='finish'){
                  //this.displayBotMessage("\\n \\n \\n");
                  //console.log("======>In Finish")
                  const jsonMatch=/(\{.+\})/.exec(eventData);
                  if(jsonMatch&&jsonMatch.length===2){
                     const jsonData=JSON.parse(jsonMatch[1]);
                     const status=jsonData.status;
                     this.statusValue(status);
                     const id=jsonData.id;
                     const createdAt=jsonData.created_at;
                     const sessionId=jsonData.session_id;
                     sessionStorage.setItem('UsersessionID',sessionId);
                     const citations=jsonData.citations;
                     //console.log('Finish Status:',status);
                     //console.log('Finish ID:',id);
                     //console.log('Finish Created At:',createdAt);
                     console.log('Finish Session ID:',sessionId);
                     //console.log('Finish Citations:',citations);
                     this.hideStopButton();
                  }
               }
               else if(eventName === 'error'){ // Handling error event
                  const jsonMatch = /(\{.+\})/.exec(eventData);
                  if(jsonMatch && jsonMatch.length === 2){
                     const jsonData = JSON.parse(jsonMatch[1]);
                     const errorMessage = jsonData.message;
                     console.error("Error occurred:", errorMessage);
                     this.displayBotMessageError(errorMessage);
                     this.hideStopButton();
                  }
               }
            }
         }
      }
      if(!response.ok){
         throw new Error('Request failed with status '+response.status);
      }
      this.hideStopButton();
      this.showSaveConversation();
   }
   catch(error){
      console.error('Error:',error);
      this.hideLoader();
      this.displayBotMessage('Sorry, something went wrong, Please try again.');
      this.hideStopButton();
   }
}

//stream delay 
delay(ms) {
   return new Promise(resolve => setTimeout(resolve, ms));
}

//line loader
showLoader(){
   const loader=this.shadowRoot.querySelector('.loader');loader.style.display='block';
   const input=this.shadowRoot.querySelector('input');input.disabled = true;
}
hideLoader(){
   const loader=this.shadowRoot.querySelector('.loader');loader.style.display='none';
}

//stop button
showStopButton(){
   const stopButton=this.shadowRoot.querySelector('.stop-button');stopButton.style.display='block';
   const sendButton=this.shadowRoot.querySelector('.send-button');sendButton.style.display='none';
   const input=this.shadowRoot.querySelector('input');input.disabled = true;
}
hideStopButton(){
   const stopButton=this.shadowRoot.querySelector('.stop-button');stopButton.style.display='none';
   const sendButton=this.shadowRoot.querySelector('.send-button');sendButton.style.display='block';
   const input=this.shadowRoot.querySelector('input');input.disabled = false;
}

//down arrow icon loader
showScroll(){const scroll=this.shadowRoot.querySelector('.scrollToBottomResponse');scroll.style.display='inline-flex';}
hideScroll(){const scroll=this.shadowRoot.querySelector('.scrollToBottomResponse');scroll.style.display='none';}

showCenterText(){const centerText=this.shadowRoot.querySelector('.centerText');
                  centerText.style.display='block';}
hideCenterText(){const centerText=this.shadowRoot.querySelector('.centerText');
               centerText.style.display='none';}
           
showToast(message) {
   const toast = this.shadowRoot.querySelector('.toast');
   if (toast) {
      toast.textContent = message;
      toast.style.display = 'block';
   }
}
hideToast() {
   const toast = this.shadowRoot.querySelector('.toast');
   if (toast) {
      toast.style.display = 'none';
   }
}

showSaveConversation() {
   const saveConversationButton = this.shadowRoot.querySelector('.btn-saveConv');
   const saveConversationButtonImg = this.shadowRoot.querySelector('.btn-saveConv img');
   saveConversationButton.disabled = false;
   saveConversationButtonImg.style.opacity = 1;
}

hideSaveConversation() {
   const saveConversationButton = this.shadowRoot.querySelector('.btn-saveConv');
   const saveConversationButtonImg = this.shadowRoot.querySelector('.btn-saveConv img');
   saveConversationButton.disabled = true;
   saveConversationButtonImg.style.opacity = 0.3;
}

sendLoggedInUserData(loguserId, loggedInUser, showInflowPopupStatus){
   this.loggedInuserId = loguserId;
   this.loggedInUserStatus = loggedInUser;
   this.showInflowPopupStatusSave = showInflowPopupStatus;
}

openLoginModelForSaveChat(UsersessionID) {
   //alert(UsersessionID);
   var userId = this.loggedInuserId;
   var UserStatus = this.loggedInUserStatus;
   var showInflowPopupStatusSave = this.showInflowPopupStatusSave;
   //console.log(loggedInuserId, loggedInUserStatus);
   if(UserStatus==false){
      if(showInflowPopupStatusSave == true){
         $("#commanSignUpPopup").modal('show');
         const url = new URL(window.location.href);
         url.searchParams.append('storedUsersessionID', UsersessionID);
         window.history.pushState({}, '', url);
      }
      else{
         $("#commanLoginPopup").modal('show');
         const url = new URL(window.location.href);
         url.searchParams.append('storedUsersessionID', UsersessionID);
         window.history.pushState({}, '', url);
      }
   }
   else{
      this.saveConversationApi(UsersessionID, userId);
      setTimeout(() => {
         window.location.href = `/my-conversation`;
      }, 2500);
   }
}

async saveConversationApi(UsersessionID, userId) {
   try {
      let url2 = `/GSGPT/conversation/save-conversation/user-id/${userId}/session-id/${UsersessionID}`;
      //console.log("In Session URL  ========>>>>>", url2);
      const response = await fetch(url2, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json', },
         body: JSON.stringify() 
      });
      if (!response.ok) {
         throw new Error('Failed ');
      }
      //console.log('request successfully');
   }
   catch (error) {
      console.error('Error requesting :', error);
      // Provide feedback to the user about the error
      this.displayBotMessageError('Failed to requesting. Please try again.');
   }
}

//send predefined question 
sendButtonQuestion(value){
   const input = this.shadowRoot.querySelector('input');
   if(value){
      this.displayUserMessage(value);
      input.disabled = true;
      this.sendMessage(value);
      this.showLoader();
      this.hideScroll();
      input.value='';
   }
}

statusValue(status){
   this.statusValueFinished = status;
}

//clear conversation and maintained question state
clearConver(){
   const clearConver=this.shadowRoot.querySelector('.clearConver');
   clearConver.style.display = 'none';
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   const scroll=this.shadowRoot.querySelector('.scrollToBottomResponse');
   if(sessionStorage.length > 0 && chatResponseContainer!='' && this.statusValueFinished!='finish'){
      this.stopButton();
   }
   setTimeout(() => {
      chatResponseContainer.innerHTML='';
      scroll.style.display='none';
      this.hideSaveConversation();
      sessionStorage.clear();
      clearConver.style.display = 'block';
   }, 6000);
}

closeChatAbort(){
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   if(sessionStorage.length > 0 && chatResponseContainer!='' && this.statusValueFinished!='finish'){
      this.stopButton();
   }
   this.closeChat();
   document.body.scrollTop = 0;
   document.documentElement.scrollTop = 0;
}

//scroll to bottom position
scrollToBottom() {
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   chatResponseContainer.scrollTop = chatResponseContainer.scrollHeight;
}

//scroll to 2nd product position
scrollToProduct() {
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   const scrollAmount = 250;
   chatResponseContainer.scrollBy({ top: scrollAmount, behavior: 'smooth' });
}

scrollToLeft() {
   const sliderContainerList = this.shadowRoot.querySelectorAll('.slider-container');
   var LatestSliderContainer = sliderContainerList[sliderContainerList.length- 1];
   LatestSliderContainer.scrollBy({left: -100, behavior: 'smooth' });
}

scrollToRight(){
   const sliderContainerList = this.shadowRoot.querySelectorAll('.slider-container');
   var LatestSliderContainer = sliderContainerList[sliderContainerList.length- 1];
   LatestSliderContainer.scrollBy({left: 100, behavior: 'smooth' });
}

async stopButton() {
   try {
      let UsersessionID1 = sessionStorage.getItem('UsersessionID');
      //console.log(UsersessionID1)
      let url2 = `/GSGPT/conversation/abortStream/${UsersessionID1}`;
      //console.log("In Session URL  ========>>>>>", url2);
      const response = await fetch(url2, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json', },
         body: JSON.stringify({custID:this.custId, customerAccessKey:this.accessKey}) 
      });
      if (!response.ok) {
         throw new Error('Failed to abort stream');
      }
      //console.log('Stream aborted successfully');
   }
   catch (error) {
      console.error('Error aborting stream:', error);
      // Provide feedback to the user about the error
      this.displayBotMessageError('Failed to abort. Please try again.');
   }
}

async productClick(productID) {
   try {
      let UsersessionID = sessionStorage.getItem('UsersessionID');
      let custId = this.custId;
      console.log("product click", productID);
      let url2 = `/GSGPT/conversation/buyNowProductDetail/${custId}/productId/${productID}/sessionId/${UsersessionID}`;
      //console.log("In Session URL  ========>>>>>", url2);
      const productResponse = await fetch(url2, {
         method: 'PUT',
         headers: {'Content-Type': 'application/json'},
         body: JSON.stringify({customerAccessKey:this.accessKey})
      });
      if (!productResponse.ok) {
         throw new Error('Failed to fetch');
      }
      const productData = await productResponse.json();
      //console.log("Product Data:", productData);
      //console.log('Response:', response);
   } 
   catch (error) {
      console.error('Error fetching:', error);
   }
}

async questionClick(questionID) {
   try {
      let UsersessionID = sessionStorage.getItem('UsersessionID');
      let custId = this.custId;
      console.log("question click", questionID);
      let url4 = `/GSGPT/conversation/question/${questionID}/${custId}`;
      //console.log("In Session URL  ========>>>>>", url4);
      const questionResponse = await fetch(url4, {
         method: 'PUT',
         headers: {'Content-Type': 'application/json'},
         body: JSON.stringify({customerAccessKey:this.accessKey})
      });
      if (!questionResponse.ok) {
         throw new Error('Failed to fetch');
      }
   } 
   catch (error) {
      console.error('Error fetching:', error);
   }
}
   
async blogClick(blogID) {
   try {
      let custId = this.custId;
      console.log("blog click", blogID);
      let url3 = `/GSGPT/conversation/blog/${blogID}/${custId}`;
      //console.log("In Session URL  ========>>>>>", url3);
      const blogResponse = await fetch(url3, {
         method: 'PUT',
         headers: {'Content-Type': 'application/json'},
         body: JSON.stringify({customerAccessKey:this.accessKey})
      });
      if (!blogResponse.ok) {
         throw new Error('Failed to fetch');
      }
      const blogData = await blogResponse.json();
   } 
   catch (error) {
      console.error('Error fetching:', error);
   }
}

displayUserMessage(message) {
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   // Create the chat message container
   const messageElement = document.createElement('div');
   messageElement.classList.add('chat-message', 'chat-message-user');

   // Create the avatar container
   const avatarContainer = document.createElement('div');
   avatarContainer.classList.add('chat-avatar');
   const avatarImg = document.createElement('img');
   avatarImg.src = "img/userAvatar.png"; // Set user avatar image URL
   avatarImg.alt = "User Avatar";
   avatarContainer.appendChild(avatarImg);

   // Create the message content container
   const messageContent = document.createElement('div');
   messageContent.classList.add('chat-message-content');
   const aboveMessage = document.createElement('div');
   messageContent.classList.add('chat-message-content-username');
   aboveMessage.textContent = "You"; // Replace with your desired message
   messageContent.appendChild(aboveMessage);

   const messageParagraph = document.createElement('span');
   messageParagraph.textContent = message;
   messageContent.appendChild(messageParagraph);

   // Append avatar and message content to the message container
   messageElement.appendChild(avatarContainer);
   messageElement.appendChild(messageContent);
   // Append the message container to the chat response container
   chatResponseContainer.appendChild(messageElement);
   // Scroll to the bottom of the chat response container
   //this.scrollToDiv();
   this.hideScroll();
   chatResponseContainer.scrollTop = chatResponseContainer.scrollHeight;
}

displayBotMessage(message) {
   var input = document.querySelector('input'); // Assuming .chat-window is the class for your chat window
   //input.blur();
   const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
   let lastMessageElement = chatResponseContainer.lastElementChild;
   // Check if the last message is a bot message
   if (lastMessageElement && lastMessageElement.classList.contains('chat-message-bot')) {
      // If the last message is a bot message, append to it
      const messageContent = lastMessageElement.querySelector('.chat-message-content');
      // Create the message paragraph
      const messageParagraph = document.createElement('span');
      //const formattedMessage = message.replace(/\$[\s]*([0-9]+\.[0-9]{2})/g, (match) => match.replace(/\s/g, '')).replace(/\\n/g, '<br>');
      const formattedMessage = message.replace(/\\n/g, '<p>');
      messageParagraph.innerHTML = formattedMessage;
      messageContent.appendChild(messageParagraph);
   } 
   else {
      // If the last message is not a bot message or there are no previous messages, create a new message container
      const messageElement = document.createElement('div');
      messageElement.classList.add('chat-message', 'chat-message-bot');
      // Create the avatar container

      const avatarContainer = document.createElement('div');
      avatarContainer.classList.add('chat-avatar');
      avatarContainer.textContent = "G";

      // Create the message content container
      const messageContent = document.createElement('div');
      messageContent.classList.add('chat-message-content');
      const aboveMessage = document.createElement('div');
      aboveMessage.classList.add('chat-message-content-username');
      aboveMessage.textContent = "Gearsay"; // Replace with bot username or identifier
      messageContent.appendChild(aboveMessage);

      // Create the message paragraph
      const messageParagraph = document.createElement('span');
      //const formattedMessage = message.replace(/\$[\s]*([0-9]+\.[0-9]{2})/g, (match) => match.replace(/\s/g, '')).replace(/\\n/g, '<br>');
      const formattedMessage = message.replace(/\\n/g, '<p>');
      messageParagraph.innerHTML = formattedMessage;
      messageContent.appendChild(messageParagraph);

      // Append avatar and message content to the message container
      messageElement.appendChild(avatarContainer);
      messageElement.appendChild(messageContent);
      // Append the message container to the chat response container
      chatResponseContainer.appendChild(messageElement);
   }
   // Scroll to the bottom of the chat response container
   this.hideLoader();
   /*if (!this.userScrolled) {
      this.scrollToBottom();
   }*/
   chatResponseContainer.scrollTop = chatResponseContainer.scrollHeight;
}

displayQuestionHeading(message) {
   const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
   const messageElement=document.createElement('div');
   messageElement.classList.add('chat-message', 'proBold', 'marQuestion');
   messageElement.innerHTML=message;
   chatResponseContainer.appendChild(messageElement);
}

displayQuestions(message, questionId){
   const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
   const messageElement=document.createElement('button');
   messageElement.classList.add('questionSet', 'marQuestion');
   messageElement.textContent = message;

   const avatarImg = document.createElement('img');
   avatarImg.src = "img/arrowQue.png";
   messageElement.appendChild(avatarImg);

   messageElement.addEventListener('click', () => {
      this.sendButtonQuestion(message);
      this.questionClick(questionId);
   });
      
   chatResponseContainer.appendChild(messageElement);
   this.hideLoader();
   //chatResponseContainer.scrollTop=chatResponseContainer.scrollHeight;
}

displayBotProduct(message, productId) {
      const chatResponseContainer = this.shadowRoot.querySelector('.scrollResponse');
      let sliderContainer = this.shadowRoot.querySelector('.slider-container');

      const preButton = document.createElement('button');
      preButton.classList.add('slider-button', 'pre-button');
      preButton.innerText = '<';

      preButton.addEventListener('click', () => {
         this.scrollToLeft();
      });

      const nextButton = document.createElement('button');
      nextButton.classList.add('slider-button', 'next-button');
      nextButton.innerText = '>';

      nextButton.addEventListener('click', () => {
         this.scrollToRight();
      });

      if (!productId ) {
        console.log("InSlider Container", sliderContainer);

        const sliderWrapper = document.createElement('div');
        sliderWrapper.classList.add('slider-wrapper'); 

        sliderContainer = document.createElement('div');
        sliderContainer.classList.add('slider-container');
        sliderContainer.appendChild(preButton);
        sliderContainer.appendChild(nextButton);

        sliderWrapper.appendChild(sliderContainer);

        chatResponseContainer.appendChild(sliderWrapper);
      }
   
      // Create the product card
      const messageElement = document.createElement('div');
      messageElement.classList.add('chat-message', 'cardProduct');
      messageElement.innerHTML = message;
   
      // Add click event to the product card
      messageElement.addEventListener('click', () => {
         this.productClick(productId);
      });

      // Add new slider for next response
      var sliderContainerList = this.shadowRoot.querySelectorAll('.slider-container');
      var LatestSliderContainer = sliderContainerList[sliderContainerList.length- 1];
      console.log("======>");
      console.log(sliderContainerList);
      console.log(LatestSliderContainer);
      LatestSliderContainer.appendChild(messageElement);
      //sliderContainer.appendChild(messageElement);
      // slider arrow more than 5
      const productCards = LatestSliderContainer.querySelectorAll('.cardProduct');
      const preButtonEl = LatestSliderContainer.querySelector('.pre-button');
      const nextButtonEl = LatestSliderContainer.querySelector('.next-button');
      if (productCards.length > 5) {
        preButtonEl.style.display = 'block';
        nextButtonEl.style.display = 'block';
      } else {
        preButtonEl.style.display = 'none';
        nextButtonEl.style.display = 'none';
      }
      // Scroll up to product
      this.scrollToProduct();
}

displayBotArticle(message, blogId) {
   const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
   const messageElement=document.createElement('div');
   messageElement.classList.add('chat-message', 'articleCard');
   messageElement.innerHTML=message;

   messageElement.addEventListener('click', () => {
      this.blogClick(blogId);
   });

   chatResponseContainer.appendChild(messageElement);
   //this.scrollToProduct();
}

displayBotMessageError(message){
   const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
   const messageElement=document.createElement('div');
   messageElement.classList.add('chat-message', 'chat-message-bot');
      
   const avatarContainer = document.createElement('div');
   avatarContainer.classList.add('chat-avatar');
   avatarContainer.textContent = "G";

   const messageContent = document.createElement('div');
   messageContent.classList.add('chat-message-content');
   const aboveMessage = document.createElement('div');
   aboveMessage.classList.add('chat-message-content-username');
   aboveMessage.textContent = "Gearsay"; // Replace with bot username or identifier
   messageContent.appendChild(aboveMessage);

   const messageParagraph = document.createElement('span');
   messageParagraph.textContent = message;
   messageContent.appendChild(messageParagraph);

   // Append avatar and message content to the message container
   messageElement.appendChild(avatarContainer);
   messageElement.appendChild(messageContent);

   //messageElement.innerHTML=message;
   chatResponseContainer.appendChild(messageElement);
   this.hideLoader();
   this.hideScroll();
   chatResponseContainer.scrollTop=chatResponseContainer.scrollHeight;
}

displayDebugMessage(message){
      const chatResponseContainer=this.shadowRoot.querySelector('.scrollResponse');
      const messageElement=document.createElement('div');
      messageElement.classList.add('chat-message', 'chat-debug');
      
      const avatarContainer = document.createElement('div');
      avatarContainer.classList.add('chat-avatar', 'chat-hide');

      const messageContent = document.createElement('div');
      messageContent.classList.add('chat-message-content');

      const messageParagraph = document.createElement('span');
      messageParagraph.innerHTML = message;
      messageContent.appendChild(messageParagraph);

      // Append avatar and message content to the message container
      messageElement.appendChild(avatarContainer);
      messageElement.appendChild(messageContent);

      //messageElement.innerHTML=message;
      chatResponseContainer.appendChild(messageElement);
      this.hideLoader();
      this.hideScroll();
      chatResponseContainer.scrollTop=chatResponseContainer.scrollHeight;
   }

}
customElements.define('chat-bot',ChatBot);