// Tình huống nhận quà: mọi màn hình và thông tin đều giả lập.
situations[1].title = 'Nhận quà qua đường link'
situations[1].description = 'Cùng bà tìm hiểu khi một trang nhận quà yêu cầu thông tin cá nhân.'
if (!currentSituation) showExperienceList()

const giftInitial = [
 {who:'sender',text:'Chúc mừng bác! Bác được nhận một phần quà tri ân. Bác bấm vào đường link để đăng ký nhận quà nhé!'},
 {who:'grandma',text:'Tôi có được nhận quà thật không cháu?'},
 {who:'sender',text:'Dạ đúng rồi bác. Bác điền thông tin để bên cháu xác nhận và gửi quà ạ.'},
 {who:'link',text:'Đường link đăng ký nhận quà'}
]
const giftMore = [
 {who:'grandma',text:'Trang này có đúng của cửa hàng không cháu?'},
 {who:'sender',text:'Dạ đúng rồi bác, bác cứ điền thông tin để nhận quà nhé!'}
]
const giftNodes = {
 start:{question:'Nếu là bà, lúc này mình sẽ làm gì?',choices:[
  {label:'Bấm vào đường link để đăng ký nhận quà',next:'form'},
  {label:'Nhắn tin hỏi thêm trong cuộc trò chuyện',next:'ask'},
  {label:'Chưa bấm link, tự kiểm tra với cửa hàng',next:'verified'}
 ]},
 ask:{question:'Người nhắn nói trang đó là của cửa hàng. Bà sẽ làm gì tiếp?',choices:[
  {label:'Tin lời người nhắn và bấm vào đường link',next:'form'},
  {label:'Chưa bấm link, tự kiểm tra với cửa hàng',next:'verified'}
 ]},
 form:{question:'Trang yêu cầu thông tin cá nhân và đăng nhập Facebook. Bà sẽ làm gì?',choices:[
  {label:'Điền thông tin và đăng nhập để nhận quà',next:'hacked'},
  {label:'Dừng lại, chưa điền và tự kiểm tra với cửa hàng',next:'verified'}
 ]}
}
let giftState={node:'start',history:[]}

function giftChatBubble(item){
 if(item.who==='link')return `<div class="gift-link-mock" aria-label="Đường link đăng ký nhận quà, nội dung mô phỏng"><span aria-hidden="true">↗</span> ${esc(item.text)} <small>mô phỏng</small></div>`
 const grandma=item.who==='grandma'
 return `<div class="chat-row ${grandma?'grandma':'account'}"><div class="chat-avatar ${grandma?'grandma-avatar':'gift-sender-avatar'}" aria-hidden="true">${grandma?'':'ĐM'}</div><div class="chat-message"><span class="chat-sender">${grandma?'Bà':'Tài khoản hiển thị “Một siêu thị điện máy”'}</span><div class="chat-bubble branch-bubble">${esc(item.text)}</div></div></div>`
}
function giftMessageScreen(includeMore){
 const messages=includeMore?[...giftInitial,...giftMore]:giftInitial
 return `<section class="story-chat gift-scene" aria-label="Đoạn tin nhắn mô phỏng"><div class="gift-chat-top"><div class="chat-avatar gift-sender-avatar" aria-hidden="true">ĐM</div><div><strong>Một siêu thị điện máy</strong><span>Tên tài khoản hiển thị · Tin nhắn mô phỏng</span></div></div><div class="chat-window branch-window">${messages.map(giftChatBubble).join('')}</div></section>`
}
function giftFormScreen(){
 return `<section class="gift-form-scene" aria-label="Trang nhận quà giả lập"><div class="gift-simulation-banner">ĐÂY LÀ TRANG GIẢ LẬP ĐỂ THỰC HÀNH</div><div class="gift-form-header"><span class="gift-form-icon" aria-hidden="true">✿</span><span>CHƯƠNG TRÌNH NHẬN QUÀ</span></div><div class="gift-form-inner"><div class="gift-present" aria-hidden="true">🎁</div><h2>Đăng ký nhận quà</h2><p>Vui lòng cung cấp thông tin và đăng nhập để xác nhận.</p><div class="gift-mock-fields" aria-label="Các thông tin trên trang mô phỏng"><div><strong>Họ và tên</strong><span>Thông tin giả lập</span></div><div><strong>Ngày sinh</strong><span>Thông tin giả lập</span></div><div><strong>Số CCCD</strong><span>Thông tin giả lập</span></div><div><strong>Số điện thoại Facebook</strong><span>Thông tin giả lập</span></div><div><strong>Mật khẩu Facebook</strong><span>••••••••</span></div></div><p class="gift-form-note">Các ô chỉ để minh họa, không thể nhập hoặc gửi thông tin thật.</p></div></section>`
}
function giftHackedScreen(){
 return `<div class="gift-outcome-story"><div class="gift-event-label">Một lúc sau…</div><section class="gift-account-alert" aria-label="Dấu hiệu tài khoản bất thường"><div class="gift-social-icon" aria-hidden="true">f</div><div><strong>Facebook</strong><p>Bà mở lại Facebook nhưng tài khoản đã đăng xuất. Bà thử đăng nhập mà không vào được.</p></div></section><div class="branch-call"><div class="branch-call-icon" aria-hidden="true">☎</div><div><span>Cuộc gọi đến · Số điện thoại đã lưu</span><strong>Cháu</strong><b>Đã kết nối</b></div></div><section class="gift-call-dialogue" aria-label="Cuộc nói chuyện qua điện thoại"><p><strong>Cháu:</strong> “Bà ơi, bà vừa nhắn mẹ con mượn tiền phải không ạ?”</p><p><strong>Bà:</strong> “Không con! Bà có nhắn gì đâu…”</p><p><strong>Bà:</strong> “Lúc nãy bà đăng nhập để nhận quà… Không lẽ tài khoản của bà bị người khác dùng rồi sao?”</p></section></div>`
}
function giftVerifiedScreen(){
 return `<div class="gift-outcome-story"><div class="branch-call"><div class="branch-call-icon" aria-hidden="true">☎</div><div><span>Cuộc gọi đi · Kênh chính thức đã tự kiểm tra</span><strong>Cửa hàng</strong><b>Đã kết nối</b></div></div><section class="gift-call-dialogue" aria-label="Cuộc gọi kiểm tra mô phỏng"><p><strong>Bà:</strong> “Tôi nhận được tin nhắn nói cửa hàng tặng quà, có đúng không cháu?”</p><p><strong>Nhân viên:</strong> “Dạ, chương trình trong tin nhắn bác vừa kể không phải thông báo của cửa hàng. Bác đừng điền thông tin vào đường link đó nhé.”</p><p><strong>Bà:</strong> “May quá, tôi hỏi lại trước.”</p></section></div>`
}
function giftEnding(hacked){
 return hacked ? `<section class="branch-ending gift-ending" tabindex="-1"><span class="branch-finish">KẾT THÚC TÌNH HUỐNG</span><h2>Tài khoản Facebook của bà đã bị chiếm quyền</h2><p>Trong câu chuyện này, người giả mạo lấy thông tin đăng nhập và dùng tài khoản của bà để nhắn tin cho người thân.</p><p><strong>Cần làm ngay:</strong> Báo cho người thân bằng điện thoại hoặc kênh khác để không ai chuyển tiền theo tin nhắn. Dùng thiết bị an toàn truy cập ứng dụng hoặc trang chính thức để đổi mật khẩu, đăng xuất phiên lạ và làm theo hướng dẫn khôi phục tài khoản. Nếu liên quan tài khoản ngân hàng hoặc giao dịch bất thường, liên hệ ngân hàng qua kênh chính thức.</p><button type="button" data-gift-restart>Thử lại từ đầu</button></section>` : `<section class="branch-ending gift-ending" tabindex="-1"><span class="branch-finish">KẾT THÚC TÌNH HUỐNG</span><h2>Bà đã kiểm tra trước khi cung cấp thông tin</h2><p>Bà chưa nhập thông tin cá nhân hoặc mật khẩu và đã tự liên hệ cửa hàng qua kênh chính thức. Lời xác nhận trong chính cuộc trò chuyện đáng ngờ chưa đủ để xác minh người nhắn.</p><button type="button" data-gift-restart>Thử lại từ đầu</button></section>`
}
function drawGift(focus=false,advance=false){
 const node=giftNodes[giftState.node]
 let content=giftState.node==='form'?giftFormScreen():giftState.node==='hacked'?giftHackedScreen():giftState.node==='verified'?giftVerifiedScreen():giftMessageScreen(giftState.node==='ask')
 const choices=node ? `<section class="branch-decision gift-decision"><h2 tabindex="-1">${esc(node.question)}</h2><div class="branch-choices">${node.choices.map((choice,i)=>`<button type="button" class="branch-option option-${i}" data-gift-choice="${i}"><span class="option-letter" aria-hidden="true">${'ABC'[i]}</span><span class="option-text">${esc(choice.label)}</span><span class="option-arrow" aria-hidden="true">→</span></button>`).join('')}</div></section>` : giftEnding(giftState.node==='hacked')
 experienceRoot.innerHTML=`<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div><header class="branch-title"><span class="eyebrow">CÙNG TRẢI NGHIỆM · TÌNH HUỐNG 02</span><h1 tabindex="-1">Nhận quà qua đường link</h1><p>Cùng bà tìm hiểu trước một lời mời nhận quà bất ngờ.</p></header><div class="branch-layout"><div class="branch-main"><div class="gift-scene-wrap" tabindex="-1">${content}</div>${choices}<div class="branch-nav">${giftState.history.length?'<button type="button" data-gift-back>← Thử lại lựa chọn trước</button>':''}<button type="button" data-gift-restart>Bắt đầu lại</button></div><p class="branch-notice">Đây là tình huống mô phỏng. Không có đường link, cuộc gọi hay thông tin đăng nhập thật.</p></div><aside class="branch-art gift-art" aria-hidden="true"><div class="branch-art-glow"></div><img src="assets/ba.png" alt=""><div><strong>Chậm một chút<br>để kiểm tra</strong><span>Bà hãy chọn theo điều mình nghĩ nhé.</span></div></aside></div>`
 experienceRoot.style.setProperty('--experience-scale',1+fontStep*.1)
 if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
 if(advance){const target=experienceRoot.querySelector('.gift-scene-wrap');target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});target.focus({preventScroll:true})}
}
function showGiftStory(focus=true){currentSituation=situations[1];giftState={node:'start',history:[]};drawGift(focus)}
experienceRoot.addEventListener('click',event=>{
 const button=event.target.closest('button');if(!button)return
 if(button.hasAttribute('data-gift-choice')){const node=giftNodes[giftState.node],choice=node?.choices[Number(button.dataset.giftChoice)];if(!choice)return;giftState.history.push(giftState.node);giftState.node=choice.next;drawGift(false,true)}
 else if(button.hasAttribute('data-gift-back')){const previous=giftState.history.pop();if(previous){giftState.node=previous;drawGift();const target=experienceRoot.querySelector('.gift-decision h2');if(target){target.scrollIntoView({behavior:'auto',block:'start'});target.focus({preventScroll:true})}}}
 else if(button.hasAttribute('data-gift-restart')){showGiftStory(false);const title=experienceRoot.querySelector('.branch-title h1');title.scrollIntoView({block:'start'});title.focus({preventScroll:true})}
})
