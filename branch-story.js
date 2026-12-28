// A practice-only branching conversation. No real calls or transfers are made.
const storyStart = [
  {who:'account', text:'Bà ơi, con đây ạ.'},
  {who:'grandma', text:'Ừ, bà nghe đây con.'},
  {who:'account', text:'Con đang cần tiền gấp, bà chuyển giúp con nhé!'},
  {who:'grandma', text:'Con có chuyện gì vậy?'},
  {who:'account', text:'Bà đừng gọi cho con, con đang bận!'}
]
const missedCall = {who:'call',title:'Cháu yêu',status:'Không có người nghe máy',detail:'Cuộc gọi đi'}
const transferStory = [
 {who:'transfer',status:'Chuyển tiền thành công',detail:'Giao dịch trong tình huống giả lập'},
 {who:'grandma',text:'Bà chuyển rồi nhé con.'},
 {who:'blocked',text:'Không gửi được tin nhắn. Tài khoản này đã chặn bà.'}
]
const storyNodes = {
 start:{question:'Nếu là bà, lúc này mình sẽ làm gì?',choices:[
  {label:'Chuyển tiền ngay vì sợ cháu có việc gấp',next:'account',add:[{who:'grandma',text:'Ừ, con gửi số tài khoản cho bà nhé.'},{who:'account',text:'Bà chuyển vào tài khoản này giúp con. Đây là tài khoản của bạn con nhé!'}, {who:'account',text:'[Thông tin tài khoản nhận tiền]'}]},
  {label:'Nhắn tin hỏi thêm',next:'ask',add:[{who:'grandma',text:'Có đúng là cháu bà không? Con đang ở đâu?'},{who:'account',text:'Dạ đúng con đây bà! Con đang bận, bà chuyển giúp con trước đi.'}]},
  {label:'Gọi cho cháu qua số điện thoại đã lưu',next:'noanswer',add:[missedCall]}
 ]},
 account:{question:'Người nhắn nói đây là tài khoản của bạn cháu. Bà sẽ làm gì tiếp?',choices:[
  {label:'Chuyển tiền theo thông tin vừa nhận',next:'transferred',add:transferStory},
  {label:'Dừng lại và gọi cho cháu để kiểm tra',next:'noanswer',add:[{who:'grandma',text:'Để bà gọi hỏi con đã nhé.'},{who:'account',text:'Bà đừng gọi, con đang bận! Bà chuyển nhanh giúp con đi.'},missedCall]}
 ]},
 ask:{question:'Người nhắn khẳng định là cháu. Bà sẽ làm gì tiếp?',choices:[
  {label:'Tin lời nhắn và chuyển tiền',next:'transferred',add:[{who:'grandma',text:'Ừ, bà chuyển giúp con nhé.'},{who:'account',text:'Bà chuyển vào tài khoản của bạn con nhé!'},...transferStory]},
  {label:'Gọi cho cháu qua số đã lưu để kiểm tra',next:'noanswer',add:[missedCall]}
 ]},
 noanswer:{question:'Chưa liên lạc được với cháu, bà sẽ làm gì?',choices:[
  {label:'Vẫn chuyển tiền vì sợ cháu đang cần gấp',next:'transferred',add:[{who:'account',text:'Bà chuyển vào tài khoản của bạn con nhé!'},...transferStory]},
  {label:'Chưa chuyển tiền, gọi hỏi người thân khác',next:'safe',add:[{who:'call',title:'Mẹ của cháu',status:'Đã kết nối',detail:'Cuộc gọi đi · Số đã lưu'},{who:'grandma',text:'Cháu có đang cần tiền gấp không con?'},{who:'relative',text:'Không mẹ ạ, cháu đang ở nhà với con. Mẹ đừng chuyển tiền nhé!'},{who:'grandma',text:'May quá, mẹ gọi hỏi con trước.'}]}
 ]},
 transferred:{ending:'Bà đã bị lừa',message:'Bà đã chuyển tiền cho người mạo danh cháu. Trước khi chuyển tiền theo tin nhắn, hãy gọi lại cho người thân qua số điện thoại đã biết để kiểm tra.'},
 safe:{ending:'Bà đã kiểm tra trước khi chuyển tiền',message:'Khi chưa liên lạc được với cháu, bà đã hỏi thêm một người thân khác và tránh được việc chuyển tiền cho người mạo danh.'}
}
let branchState = {node:'start', messages:[], history:[]}
function storyBubble(item,index,inCall=false){
 const fresh=Number.isInteger(branchState.newIndex)&&branchState.newIndex>=0&&index>=branchState.newIndex
 const marker=(index===branchState.newIndex?' branch-new':'')+(fresh?' branch-fresh':''); const tab=index===branchState.newIndex?' tabindex="-1"':''
 const first=index===branchState.newIndex?'<div class="branch-new-label">Diễn biến tiếp theo</div>':''
 if(item.who==='call') return `${first}<div class="branch-call${marker}"${tab}><div class="branch-call-icon" aria-hidden="true">☎</div><div><span>${esc(item.detail)}</span><strong>${esc(item.title)}</strong><b>${esc(item.status)}</b></div></div>`
 if(item.who==='transfer') return `${first}<div class="branch-transfer${marker}"${tab}><span aria-hidden="true">✓</span><div><strong>${esc(item.status)}</strong><small>${esc(item.detail)}</small></div></div>`
 if(item.who==='blocked') return `${first}<div class="branch-blocked${marker}"${tab}><span aria-hidden="true">!</span>${esc(item.text)}</div>`
 if(item.who==='system') return `${first}<div class="branch-system${marker}"${tab}>${esc(item.text)}</div>`
 const isB=item.who==='grandma'; const name=isB?(inCall?'Bà · trong cuộc gọi':'Bà'):item.who==='child'?'Cháu · trong cuộc gọi':item.who==='relative'?'Mẹ của cháu · trong cuộc gọi':'Tài khoản “Cháu yêu”'
 const avatar=isB?'grandma-avatar':item.who==='relative'?'relative-avatar':'account-avatar'
 return `${first}<div class="chat-row ${isB?'grandma':'account'}${inCall?' call-dialogue':''}${marker}"${tab}><div class="chat-avatar ${avatar}" aria-hidden="true">${item.who==='relative'?'M':''}</div><div class="chat-message"><span class="chat-sender">${esc(name)}</span><div class="chat-bubble branch-bubble">${esc(item.text)}</div></div></div>`
}
function storyMessages(items){let inCall=false;return items.map((item,i)=>{if(item.who==='call')inCall=item.status!=='Không có người nghe máy';else if(item.who==='account'||item.who==='transfer'||item.who==='blocked')inCall=false;return storyBubble(item,i,inCall)}).join('')}
function drawBranch(focus=false, advance=false){
 const node=storyNodes[branchState.node]
 const choices=node.choices ? `<section class="branch-decision" aria-labelledby="branch-question"><h2 id="branch-question" tabindex="-1">${esc(node.question)}</h2><div class="branch-choices">${node.choices.map((choice,i)=>`<button type="button" class="branch-option option-${i}" data-branch-choice="${i}"><span class="option-letter" aria-hidden="true">${'ABC'[i]}</span><span class="option-text">${esc(choice.label)}</span><span class="option-arrow" aria-hidden="true">→</span></button>`).join('')}</div></section>` : `<section class="branch-ending" tabindex="-1"><span class="branch-finish">KẾT THÚC TÌNH HUỐNG</span><h2>${esc(node.ending)}</h2><p>${esc(node.message)}</p><button type="button" data-branch-restart>Thử lại từ đầu</button></section>`
 experienceRoot.innerHTML=`<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div><header class="branch-title"><span class="eyebrow">CÙNG TRẢI NGHIỆM · TÌNH HUỐNG 01</span><h1 tabindex="-1">Tin nhắn bất ngờ</h1><p>Mỗi lựa chọn sẽ đưa câu chuyện đi theo một hướng khác.</p></header><div class="branch-layout"><main class="branch-main"><section class="story-chat" aria-label="Cuộc trò chuyện mô phỏng"><div class="story-chat-top"><div class="chat-avatar account-avatar" aria-hidden="true"></div><div><strong>Cháu yêu</strong><span>Tài khoản hiển thị · Tin nhắn mô phỏng</span></div><div class="chat-badge">Tình huống giả lập</div></div><div class="chat-window branch-window" aria-label="Nội dung câu chuyện">${storyMessages(branchState.messages)}</div></section>${choices}<div class="branch-nav">${branchState.history.length?'<button type="button" data-branch-back>← Thử lại lựa chọn trước</button>':''}<button type="button" data-branch-restart>Bắt đầu lại</button></div><p class="branch-notice">Đây là tình huống mô phỏng: không có cuộc gọi hay giao dịch thật. Không nhập thông tin cá nhân hoặc tài khoản.</p></main><aside class="branch-art" aria-hidden="true"><div class="branch-art-glow"></div><img src="assets/ba.png" alt=""><div><strong>Mỗi lựa chọn<br>một câu chuyện</strong><span>Bà hãy chọn theo điều mình nghĩ nhé.</span></div></aside></div>`
 experienceRoot.style.setProperty('--experience-scale',1+fontStep*.1)
 if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
 if(advance){const target=experienceRoot.querySelector('.branch-new') || experienceRoot.querySelector('.branch-decision h2, .branch-ending');target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});target.focus({preventScroll:true})}
}
showMessageStory = function(focus=true){currentSituation=situations[0];branchState={node:'start',messages:storyStart.map(x=>({...x})),history:[]};drawBranch(focus)}
experienceRoot.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return
 if(button.hasAttribute('data-branch-choice')){
  const choice=storyNodes[branchState.node].choices[Number(button.dataset.branchChoice)];if(!choice)return
  branchState.history.push({node:branchState.node,messages:branchState.messages.slice()});branchState.newIndex=branchState.messages.length;branchState.messages.push(...choice.add);branchState.node=choice.next;drawBranch(false,true)
 }else if(button.hasAttribute('data-branch-back')){
  const previous=branchState.history.pop();if(previous){branchState.node=previous.node;branchState.messages=previous.messages;branchState.newIndex=-1;drawBranch(false,true)}
 }else if(button.hasAttribute('data-branch-restart')){showMessageStory(false);const target=experienceRoot.querySelector('.branch-title h1');target.scrollIntoView({block:'start'});target.focus({preventScroll:true})}
})
