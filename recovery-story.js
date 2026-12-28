// Tình huống độc lập: mọi cuộc gọi và giao dịch đều là giả lập.
situations[3].title = 'Khi đã lỡ chuyển tiền'
situations[3].description = 'Cùng ông tìm cách xử lý và nhờ hỗ trợ khi nghi ngờ bị lừa.'
showExperienceList()

const recoveryInitial = [
 {who:'friend',text:'Ông ơi, tôi vừa gửi một món quà từ nước ngoài về tặng ông đấy!'},
 {who:'grandpa',text:'Ồ, thật à? Cảm ơn ông nhé! Quý hóa quá.'},
 {who:'friend',text:'Có gì đâu, mình nói chuyện với nhau lâu rồi mà. Tôi gửi chút quà để ông vui thôi.'},
 {who:'time',text:'Vài hôm sau…'},
 {who:'friend',text:'Ông ơi, tôi vừa được báo là món quà gửi cho ông đang vướng thủ tục thông quan ở Việt Nam. Họ nói cần đóng một khoản phí thì mới chuyển quà đến cho ông được. Ông chuyển tiền vào tài khoản này để nhận quà nhé.'},
 {who:'transaction', title:'Chuyển tiền thành công', body:'Giao dịch đã thực hiện'},
 {who:'grandpa',text:'Tôi chuyển rồi, ông kiểm tra giúp tôi nhé.'}
]
const recoveryContinuation = [
 {who:'time',text:'Một lúc sau…'},
 {who:'friend',text:'Ông ơi, tôi vừa hỏi lại thì họ nói còn thiếu một khoản phí nữa. Ông chuyển thêm giúp tôi nhé, xong là quà sẽ được giao ngay.'},
 {who:'grandpa',text:'Ừ… vậy để tôi chuyển thêm. Mong là quà sớm đến.'},
 {who:'transaction',title:'Chuyển tiền thành công',body:'Giao dịch đã thực hiện'},
 {who:'grandpa',text:'Tôi chuyển rồi, ông kiểm tra giúp tôi nhé!'},
 {who:'blocked',text:'Không gửi được tin nhắn. Tài khoản này đã chặn ông.'},
 {who:'thought',text:'Không lẽ mình bị lừa rồi sao? Bây giờ phải làm thế nào đây?'}
]
const recoveryNodes = {
 opening:{choices:[{label:'Xem tiếp câu chuyện',next:'start',add:recoveryContinuation}]},
 start:{question:'Nếu là ông, lúc này mình sẽ làm gì?',choices:[
  {label:'Gọi ngân hàng qua số chính thức và báo người thân',next:'bank',add:[{who:'phone',title:'Ngân hàng',detail:'Cuộc gọi đi · Số chính thức',status:'Đã kết nối'},{who:'grandpa',text:'Tôi vừa chuyển tiền và nghi mình bị lừa. Nhờ ngân hàng kiểm tra, hỗ trợ giúp tôi.'},{who:'bank',text:'Chúng tôi đã tiếp nhận thông tin. Ông vui lòng giữ lại nội dung giao dịch và làm theo hướng dẫn của ngân hàng.'},{who:'phone',title:'Cháu',detail:'Cuộc gọi đi · Số đã lưu',status:'Đã kết nối'},{who:'grandpa',text:'Con ơi, ông vừa chuyển tiền cho người lạ. Ông đã gọi ngân hàng rồi…'},{who:'child',text:'Ông bình tĩnh nhé. Con sẽ cùng ông giữ lại tin nhắn, thông tin giao dịch và đến cơ quan công an trình báo.'}]},
  {label:'Giữ im lặng vì sợ con cháu lo và trách mình',next:'quiet',add:[{who:'thought',text:'Mình cứ để đó đã… Nói ra không biết các con có buồn không.'},{who:'child',text:'Ông ơi, hôm nay ông có chuyện gì mà cứ lo lắng vậy ạ?'},{who:'grandpa',text:'Ông… ông không biết có nên nói với con không.'}]},
  {label:'Tìm người trên mạng nói có thể lấy lại tiền',next:'search',add:[{who:'advert',title:'HỖ TRỢ LẤY LẠI TIỀN',body:'Liên hệ ngay để được hỗ trợ làm hồ sơ!'},{who:'thought',text:'Không biết họ có thể giúp mình lấy lại tiền không nhỉ?'},{who:'account',text:'Bác chuyển một khoản phí làm hồ sơ, chúng cháu sẽ giúp bác lấy lại tiền nhé!'}]}
 ]},
 quiet:{question:'Khi cháu hỏi, ông sẽ làm gì?',choices:[
  {label:'Nói với cháu để cùng tìm cách xử lý',next:'told',add:[{who:'grandpa',text:'Ông vừa chuyển tiền và nghi là mình bị lừa. Ông lo lắm con ạ.'},{who:'child',text:'Ông đừng lo một mình nhé. Con cùng ông gọi ngân hàng qua số chính thức ngay ạ.'},{who:'phone',title:'Ngân hàng',detail:'Cuộc gọi đi · Số chính thức',status:'Đã kết nối'},{who:'bank',text:'Chúng tôi đã tiếp nhận thông tin. Ông vui lòng giữ lại nội dung giao dịch và làm theo hướng dẫn của ngân hàng.'}]},
  {label:'Tiếp tục giữ im lặng',next:'alone',add:[{who:'grandpa',text:'Không có gì đâu con, ông ổn mà.'},{who:'thought',text:'Mình vẫn lo quá… Không biết phải làm thế nào.'}]}
 ]},
 search:{question:'Người tự xưng hỗ trợ yêu cầu chuyển phí. Ông sẽ làm gì?',choices:[
  {label:'Chuyển phí để mong lấy lại khoản tiền đã mất',next:'lostagain',add:[{who:'transaction',title:'Chuyển phí thành công',body:'Giao dịch đã thực hiện'},{who:'grandpa',text:'Tôi đã chuyển phí rồi, nhờ hỗ trợ giúp tôi.'},{who:'blocked',text:'Không gửi được tin nhắn. Tài khoản hỗ trợ đã chặn ông.'}]},
  {label:'Không chuyển thêm, gọi ngân hàng qua số chính thức',next:'bankAfter',add:[{who:'thought',text:'Mình chưa nên chuyển thêm tiền. Để gọi ngân hàng hỏi trước đã.'},{who:'phone',title:'Ngân hàng',detail:'Cuộc gọi đi · Số chính thức',status:'Đã kết nối'},{who:'grandpa',text:'Tôi vừa chuyển tiền và nghi mình bị lừa. Nhờ ngân hàng kiểm tra, hỗ trợ giúp tôi.'},{who:'bank',text:'Chúng tôi đã tiếp nhận thông tin. Ông vui lòng giữ lại nội dung giao dịch và làm theo hướng dẫn của ngân hàng.'}]}
 ]},
 bank:{ending:'Ông đã chủ động tìm hỗ trợ',message:'Ông đã báo ngân hàng và chia sẻ với cháu. Cả nhà tiếp tục giữ bằng chứng, trình báo cơ quan công an và làm theo hướng dẫn. Báo sớm giúp các bên kiểm tra, nhưng không bảo đảm lấy lại được tiền.'},
 told:{ending:'Ông đã chia sẻ với cháu',message:'Nói ra giúp ông có người cùng xử lý. Hãy tiếp tục liên hệ ngân hàng, giữ lại thông tin giao dịch và trình báo cơ quan công an. Không ai nên phải đối mặt với chuyện này một mình.'},
 alone:{ending:'Ông vẫn đang lo lắng',message:'Bất kỳ ai cũng có thể bị lừa. Ông hãy nói với người tin cậy, liên hệ ngay ngân hàng qua số chính thức và giữ lại thông tin giao dịch để được hỗ trợ.'},
 lostagain:{ending:'Ông đã mất thêm tiền',message:'Trong câu chuyện, tài khoản giả hỗ trợ lấy lại tiền đã tiếp tục lừa ông. Hãy dừng liên lạc, không chuyển thêm tiền, báo ngân hàng qua số chính thức và trình báo cơ quan công an.'},
 bankAfter:{ending:'Ông đã dừng lại và báo ngân hàng',message:'Ông không chuyển thêm phí cho tài khoản lạ. Hãy nhờ người thân cùng giữ lại tin nhắn, thông tin giao dịch và trình báo cơ quan công an. Không có gì bảo đảm tiền sẽ được lấy lại.'}
}
let recoveryState={node:'opening',messages:[],history:[],newIndex:-1}
let recoveryHelpOpen=false
let recoveryHelpTopic='money'
let recoveryFeedback=null
let recoverySeparateStart=null
function recoveryOutcome(location){
 if(!recoveryFeedback)return ''
 const bank=recoveryFeedback==='bank'
 const title=bank?'Ông đã chủ động tìm hỗ trợ':'Ông đang lo lắng và chưa dám nói ra'
 const paragraph=bank?'Ông liên hệ ngân hàng qua số chính thức để báo giao dịch, đồng thời nhờ người thân giúp đỡ. Ông giữ lại tin nhắn và thông tin chuyển tiền để cung cấp khi cần.':'Ông sợ con cháu buồn hoặc trách mình nên giữ chuyện trong lòng. Nếu không sớm báo ngân hàng và nhờ hỗ trợ, việc kiểm tra giao dịch có thể bị chậm lại.'
 const guidance=bank?'Báo sớm giúp ngân hàng kiểm tra và hướng dẫn xử lý, nhưng không bảo đảm sẽ lấy lại được tiền.':'Ông hãy nói với một người tin cậy và liên hệ ngân hàng qua số chính thức càng sớm càng tốt.'
 return `<section class="recovery-result recovery-result-${location}" tabindex="-1" aria-label="Kết quả lựa chọn"><img src="assets/ket-qua-${bank?'a':'b'}.png" alt="${bank?'Ông trao đổi với nhân viên ngân hàng và công an':'Cháu nhẹ nhàng nắm tay ông'}"><div class="recovery-result-copy"><span class="branch-finish">SAU LỰA CHỌN CỦA ÔNG</span><h2>${esc(title)}</h2><p>${esc(paragraph)}</p><p><strong>${bank?'Điều cần nhớ:':'Ông có thể làm gì?'}</strong> ${esc(guidance)}</p><button type="button" data-recovery-other>Thử lựa chọn khác</button></div></section>`
}
function recoveryItem(item,index){
 const fresh=recoveryState.newIndex>=0&&index>=recoveryState.newIndex
 const first=index===recoveryState.newIndex
 const label=first?'<div class="branch-new-label">Diễn biến tiếp theo</div>':''
 const marker=(first?' branch-new':'')+(fresh?' branch-fresh':'')
 const tab=first?' tabindex="-1"':''
 if(item.who==='transaction')return `${label}<div class="branch-transfer${marker}"${tab}><span aria-hidden="true">✓</span><div><strong>${esc(item.title)}</strong><small>${esc(item.body)}</small></div></div>`
 if(item.who==='time')return `${label}<div class="branch-system${marker}"${tab}>${esc(item.text)}</div>`
 if(item.who==='blocked')return `${label}<div class="branch-blocked${marker}"${tab}><span aria-hidden="true">!</span>${esc(item.text)}</div>`
 if(item.who==='phone')return `${label}<div class="branch-call${marker}"${tab}><div class="branch-call-icon" aria-hidden="true">☎</div><div><span>${esc(item.detail)}</span><strong>${esc(item.title)}</strong><b>${esc(item.status)}</b></div></div>`
 if(item.who==='advert')return `${label}<div class="recovery-ad${marker}"${tab}><span>Thông tin trên mạng · Giả lập</span><strong>${esc(item.title)}</strong><p>${esc(item.body)}</p></div>`
 if(item.who==='thought')return `${label}<div class="recovery-thought${marker}"${tab}><span>Ông nghĩ</span><p>“${esc(item.text)}”</p></div>`
 const own=item.who==='grandpa'
 const names={grandpa:'Ông',child:'Cháu',bank:'Nhân viên ngân hàng',account:'Tài khoản tự xưng hỗ trợ',friend:'Người bạn quen qua mạng',courier:'Người tự xưng đơn vị vận chuyển'}
 const avatar=own?'grandpa-avatar':item.who==='child'?'account-avatar':'recovery-generic-avatar'
 const avatarLabel=item.who==='bank'?'NH':item.who==='account'?'?':item.who==='friend'?'B':item.who==='courier'?'GH':''
 return `${label}<div class="chat-row ${own?'grandma':'account'}${marker}"${tab}><div class="chat-avatar ${avatar}" aria-hidden="true">${avatarLabel}</div><div class="chat-message"><span class="chat-sender">${esc(names[item.who]||'')}</span><div class="chat-bubble branch-bubble ${item.who==='account'?'recovery-stranger':''}">${esc(item.text)}</div></div></div>`
}
function recoveryHelp(){
 if(!recoveryHelpOpen)return ''
 const content=recoveryHelpTopic==='money' ? `<ol><li><strong>Dừng lại:</strong> Không chuyển thêm tiền hay tiếp tục làm theo yêu cầu của người đáng ngờ.</li><li><strong>Liên hệ ngay ngân hàng</strong> qua số chính thức trong ứng dụng hoặc mặt sau thẻ. Thông báo giao dịch, đề nghị kiểm tra và hướng dẫn bảo vệ tài khoản.</li><li><strong>Nhờ người tin cậy hỗ trợ:</strong> Giữ lại tin nhắn, thông tin và chứng từ giao dịch; trình báo cơ quan công an gần nhất.</li></ol><p>Báo sớm giúp các bên kiểm tra; việc lấy lại tiền không được bảo đảm.</p>` : `<ol><li><strong>Liên hệ ngay đơn vị liên quan</strong> qua kênh chính thức để được hướng dẫn bảo vệ tài khoản; nếu liên quan ngân hàng thì báo ngay ngân hàng.</li><li><strong>Không cung cấp thêm mã, mật khẩu</strong> và thay đổi mật khẩu liên quan theo hướng dẫn trên thiết bị an toàn.</li><li>Nếu nghi điện thoại đã cài ứng dụng lạ hoặc bị điều khiển, <strong>ngắt kết nối mạng trên thiết bị đó và dùng thiết bị an toàn khác</strong> để liên hệ ngân hàng. Giữ lại bằng chứng, nhờ người thân và trình báo công an khi có dấu hiệu lừa đảo.</li></ol>`
 return `<section class="recovery-help-panel" aria-label="Hướng dẫn xử lý" tabindex="-1"><h2>Những việc cần làm ngay</h2><div class="recovery-help-tabs"><button type="button" data-recovery-topic="money" aria-pressed="${recoveryHelpTopic==='money'}">Đã chuyển tiền</button><button type="button" data-recovery-topic="data" aria-pressed="${recoveryHelpTopic==='data'}">Đã lộ mã hoặc mật khẩu</button></div>${content}<button class="recovery-close" type="button" data-recovery-help>Thu gọn hướng dẫn</button></section>`
}
function drawRecovery(focus=false,advance=false){
 const node=recoveryNodes[recoveryState.node]
 const separate=recoverySeparateStart!==null
 const visibleMessages=separate?recoveryState.messages.slice(recoverySeparateStart):recoveryState.messages
 const originalNewIndex=recoveryState.newIndex
 if(separate && recoveryState.newIndex>=0)recoveryState.newIndex-=recoverySeparateStart
 const chatMarkup=visibleMessages.map(recoveryItem).join('')
 recoveryState.newIndex=originalNewIndex
 const choices=recoveryState.node==='opening' ? `<div class="recovery-next"><button type="button" data-recovery-choice="0">Xem tiếp câu chuyện <span aria-hidden="true">→</span></button></div>` : node.choices ? `<section class="branch-decision"><h2 tabindex="-1">${esc(node.question)}</h2><div class="branch-choices">${node.choices.map((choice,i)=>`<button type="button" class="branch-option option-${i}" data-recovery-choice="${i}"><span class="option-letter" aria-hidden="true">${'ABC'[i]}</span><span class="option-text">${esc(choice.label)}</span><span class="option-arrow" aria-hidden="true">→</span></button>`).join('')}</div></section>` : `<section class="branch-ending" tabindex="-1"><span class="branch-finish">KẾT THÚC TÌNH HUỐNG</span><h2>${esc(node.ending)}</h2><p>${esc(node.message)}</p><button type="button" data-recovery-restart>Thử lại từ đầu</button></section>`
 experienceRoot.innerHTML=`<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div><header class="branch-title"><span class="eyebrow">CÙNG TRẢI NGHIỆM · TÌNH HUỐNG 04</span><h1 tabindex="-1">Khi đã lỡ chuyển tiền</h1><p>Cùng ông lựa chọn cách xử lý trong một tình huống bất ngờ.</p></header><div class="branch-layout"><div class="branch-main"><button type="button" class="recovery-help-toggle" data-recovery-help aria-expanded="${recoveryHelpOpen}"><span aria-hidden="true">✚</span> Tôi đang gặp chuyện này — xem cách xử lý ngay</button>${recoveryHelp()}<section class="story-chat recovery-scene" aria-label="Câu chuyện mô phỏng"><div class="recovery-scene-top"><div class="chat-avatar grandpa-avatar" aria-hidden="true"></div><div><strong>${separate?'Tìm người giúp lấy lại tiền':'Câu chuyện của ông'}</strong><span>${separate?'Một tình huống tiếp theo':'Tình huống mô phỏng'}</span></div></div><div class="chat-window branch-window">${chatMarkup}</div></section>${choices}${recoveryOutcome('mobile')}<div class="branch-nav">${recoveryState.history.length?'<button type="button" data-recovery-back>← Thử lại lựa chọn trước</button>':''}<button type="button" data-recovery-restart>Bắt đầu lại</button></div><p class="branch-notice">Đây là tình huống mô phỏng, không thực hiện cuộc gọi hay giao dịch thật. Không nhập thông tin cá nhân hoặc tài khoản.</p></div><div class="recovery-aside"><aside class="branch-art recovery-art" aria-hidden="true"><div class="branch-art-glow"></div><img src="assets/ong.png" alt=""><div><strong>Mình cùng tìm<br>cách xử lý</strong><span>Ông không cần lo lắng một mình.</span></div></aside>${recoveryOutcome('desktop')}</div></div>`
 experienceRoot.style.setProperty('--experience-scale',1+fontStep*.1)
 if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
 if(advance){const target=experienceRoot.querySelector('.branch-new')||experienceRoot.querySelector('.branch-decision h2,.branch-ending');if(target){target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});target.focus({preventScroll:true})}}
}
function showRecoveryStory(focus=true){currentSituation=situations[3];recoveryState={node:'opening',messages:recoveryInitial.map(x=>({...x})),history:[],newIndex:-1};recoveryFeedback=null;recoverySeparateStart=null;recoveryHelpOpen=false;recoveryHelpTopic='money';drawRecovery(focus)}
experienceRoot.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return
 if(button.hasAttribute('data-recovery-choice')){
  const index=Number(button.dataset.recoveryChoice)
  if(recoveryState.node==='start' && index<2){recoveryFeedback=index===0?'bank':'quiet';drawRecovery();const panel=experienceRoot.querySelector(matchMedia('(max-width: 760px)').matches?'.recovery-result-mobile':'.recovery-result-desktop');panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});panel.focus({preventScroll:true});return}
  const choice=recoveryNodes[recoveryState.node].choices[index];if(!choice)return
  recoveryState.history.push({node:recoveryState.node,messages:recoveryState.messages.slice(),separateStart:recoverySeparateStart});recoveryState.newIndex=recoveryState.messages.length;if(recoveryState.node==='start' && index===2)recoverySeparateStart=recoveryState.messages.length;recoveryFeedback=null;recoveryState.messages.push(...choice.add);recoveryState.node=choice.next;drawRecovery(false,true)
 }else if(button.hasAttribute('data-recovery-back')){
  const prior=recoveryState.history.pop();if(prior){recoveryState.node=prior.node;recoveryState.messages=prior.messages;recoverySeparateStart=prior.separateStart;recoveryFeedback=null;recoveryState.newIndex=-1;drawRecovery(false,true)}
 }else if(button.hasAttribute('data-recovery-other')){recoveryFeedback=null;drawRecovery();const target=experienceRoot.querySelector('.branch-decision h2');target.scrollIntoView({block:'center'});target.focus({preventScroll:true})
 }else if(button.hasAttribute('data-recovery-restart')){showRecoveryStory(false);const target=experienceRoot.querySelector('.branch-title h1');target.scrollIntoView({block:'start'});target.focus({preventScroll:true})
 }else if(button.hasAttribute('data-recovery-help')){recoveryHelpOpen=!recoveryHelpOpen;drawRecovery();const target=experienceRoot.querySelector(recoveryHelpOpen?'.recovery-help-panel':'[data-recovery-help]');target.scrollIntoView({block:'start'});target.focus({preventScroll:true})
 }else if(button.hasAttribute('data-recovery-topic')){recoveryHelpTopic=button.dataset.recoveryTopic;drawRecovery();const target=experienceRoot.querySelector(`[data-recovery-topic="${recoveryHelpTopic}"]`);target.focus({preventScroll:true})}
})
