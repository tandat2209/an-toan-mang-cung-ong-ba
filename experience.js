const experienceRoot = document.querySelector('#experience')
const icons = {
  message: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h6M10 18h4"/>',
  phone: '<path d="M7 4 5 6c-.8.8.5 4 3.5 7s6.2 4.3 7 3.5l2-2-3.4-2-1.5 1.4a14 14 0 0 1-3.5-3.5l1.4-1.5z"/><path d="M15 4c2.8.6 4.4 2.2 5 5"/>',
  gift: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3 7h18v3H3zM12 7v13M12 7C7 7 7 3.5 9.2 3.5c1.3 0 2.1 1.4 2.8 3.5ZM12 7c5 0 5-3.5 2.8-3.5-1.3 0-2.1 1.4-2.8 3.5Z"/>',
  help: '<path d="M12 3 20 6v5c0 5-3.5 8.2-8 10-4.5-1.8-8-5-8-10V6z"/><path d="M12 8v6M9 11h6"/>'
}
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`
const situations = [
 {id:'tin-nhan', icon:'message', title:'Tin nhắn nhờ chuyển tiền', description:'Cùng tìm những điều cần chú ý trong một tin nhắn từ “người thân”.', label:'Tin nhắn mẫu', sender:'Người gửi hiển thị: “Cháu yêu”', instruction:'Hãy chạm vào từng câu trong tin nhắn để xem câu đó có điều gì cần chú ý nhé.',
  items:[['Bà ơi, con đây ạ.','Đây là lời chào. Tên và cách xưng hô chưa đủ để biết chắc ai đang nhắn tin.'],['Con đang cần tiền gấp.','Lời nhắn gấp gáp có thể khiến mình vội làm theo. Hãy bình tĩnh kiểm tra trước nhé.'],['Bà chuyển giúp con vào tài khoản này nhé.','Trước khi chuyển tiền, hãy gọi trực tiếp cho người thân qua số điện thoại đã biết để xác minh.'],['Bà đừng gọi cho con, con đang bận!','Việc đề nghị không gọi lại là điều cần chú ý. Hãy chủ động gọi qua số quen thuộc hoặc hỏi người thân khác.']],
  hint:'Hãy chú ý lời nhắn khiến bà phải làm ngay hoặc không thể gọi lại.', answer:'Cần kiểm tra yêu cầu chuyển tiền gấp và lời đề nghị không gọi lại. Tên hiển thị hay cách xưng hô không đủ để xác minh người nhắn.', reminder:'Trước khi chuyển tiền theo tin nhắn, hãy gọi cho người thân qua số điện thoại đã biết.'},
 {id:'cuoc-goi', icon:'phone', title:'Cuộc gọi hỏi mã xác nhận', description:'Cùng nhận biết những lời nói cần kiểm tra trong một cuộc gọi.', label:'Cuộc gọi mẫu', sender:'Những lời người gọi nói', instruction:'Hãy chạm vào từng câu để xem điều gì cần chú ý trong cuộc gọi nhé.',
  items:[['Cháu chào bác ạ.','Đây là lời chào. Cách nói lịch sự chưa xác minh được người gọi là ai.'],['Cháu gọi từ bộ phận hỗ trợ tài khoản.','Người gọi tự giới thiệu chưa đủ chứng minh danh tính. Khi cần, hãy tự liên hệ đơn vị đó qua kênh chính thức.'],['Bác đọc mã vừa gửi đến điện thoại cho cháu nhé.','Không đọc hay gửi mã xác nhận cho người gọi. Mã có thể dùng để đăng nhập hoặc xác nhận giao dịch.'],['Bác làm ngay để tài khoản không bị khóa.','Lời thúc giục và đe dọa khóa tài khoản là điều cần cảnh giác. Hãy dừng cuộc gọi và kiểm tra qua kênh chính thức.']],
  hint:'Hãy tìm lời yêu cầu đọc mã và lời thúc giục phải làm ngay.', answer:'Không chia sẻ mã xác nhận. Lời tự xưng hỗ trợ và thúc giục khóa tài khoản cũng cần được xác minh qua kênh chính thức.', reminder:'Giữ kín mã xác nhận. Tự liên hệ đơn vị liên quan qua số điện thoại hoặc ứng dụng chính thức.'},
 {id:'trung-thuong', icon:'gift', title:'Tin báo trúng thưởng', description:'Cùng xem lời mời nhận quà có điều gì cần chú ý.', label:'Thông báo mẫu', sender:'Nội dung thông báo nhận quà', instruction:'Hãy chạm vào từng câu để xem điều gì cần kiểm tra trước khi nhận quà nhé.',
  items:[['Xin chào, chúng tôi có thông báo dành cho bạn.','Đây là lời mở đầu, chưa đủ để biết thông báo có đáng tin hay không.'],['Bạn đã trúng một phần quà đặc biệt.','Thông báo trúng thưởng bất ngờ cần được xác minh với đơn vị tổ chức qua kênh chính thức.'],['Vui lòng chuyển phí để nhận quà.','Yêu cầu chuyển phí trước khi nhận quà là điều cần cảnh giác. Đừng vội trả tiền.'],['Bấm đường dẫn và cung cấp thông tin ngay hôm nay.','Đường dẫn lạ, yêu cầu cung cấp thông tin và lời thúc giục đều cần kiểm tra. Đừng vội bấm hoặc cung cấp thông tin.']],
  hint:'Hãy tìm yêu cầu liên quan đến tiền, thông tin cá nhân hoặc sự thúc giục.', answer:'Cần kiểm tra thông báo trúng thưởng bất ngờ, yêu cầu chuyển phí và yêu cầu bấm đường dẫn, cung cấp thông tin gấp.', reminder:'Chưa vội bấm đường dẫn hay chuyển phí. Tự kiểm tra với đơn vị tổ chức qua kênh chính thức.'},
 {id:'can-ho-tro', icon:'help', title:'Khi đã lỡ chuyển tiền hoặc cung cấp thông tin', description:'Cùng tìm những việc cần làm ngay để được hỗ trợ.', label:'Các việc làm mẫu', sender:'Cùng chọn việc cần làm', instruction:'Hãy chạm vào từng việc để xem mình nên làm gì khi đã lỡ chuyển tiền theo tin nhắn đáng ngờ nhé.',
  items:[['Dừng liên lạc và không chuyển thêm tiền.','Nên làm. Dừng trao đổi với người liên hệ đáng ngờ và không chuyển thêm tiền.'],['Gọi ngay ngân hàng qua số chính thức.','Nên làm. Báo ngay giao dịch hoặc thông tin đã lộ và nhờ ngân hàng hướng dẫn bảo vệ tài khoản, kiểm tra giao dịch.'],['Nhờ người thân hỗ trợ, giữ lại tin nhắn và chứng từ.','Nên làm. Người thân có thể giúp liên hệ và lưu lại chứng cứ. Không chia sẻ mật khẩu hay mã xác nhận.'],['Chuyển thêm tiền theo yêu cầu để lấy lại tiền cũ.','Không nên. Đừng chuyển thêm tiền để “lấy lại tiền”. Hãy liên hệ ngân hàng qua kênh chính thức và nhờ người thân hỗ trợ.']],
  hint:'Hãy tìm những việc giúp ngăn rủi ro và liên hệ nơi có thể hỗ trợ.', answer:'Nên dừng liên lạc, gọi ngân hàng qua số chính thức, nhờ người thân hỗ trợ và giữ bằng chứng. Không chuyển thêm tiền để lấy lại tiền.', reminder:'Ai cũng có thể gặp tình huống này. Hãy bình tĩnh nhờ người tin cậy hỗ trợ và liên hệ ngay đơn vị liên quan.'}
]
let currentSituation = null
let fontStep = 0
const esc = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function controls() {return `<div class="experience-type" aria-label="Điều chỉnh cỡ chữ"><span>Cỡ chữ</span><button type="button" data-size="smaller" aria-label="Giảm cỡ chữ">A−</button><button type="button" data-size="larger" aria-label="Tăng cỡ chữ">A+</button></div>`}
function showExperienceList(focus = false) {
  currentSituation = null
  experienceRoot.innerHTML = `<div class="experience-top"><a class="experience-back" href="#trang-chu">← Về trang chủ</a>${controls()}</div><header class="experience-intro"><span class="eyebrow">CON CÙNG ÔNG BÀ</span><h1 tabindex="-1">Cùng trải nghiệm</h1><p>Cùng nhau quan sát, nhận biết và tìm cách xử lý những tình huống quen thuộc trên mạng.</p></header><div class="experience-grid">${situations.map((s,i)=>`<article class="experience-card card-${i}"><div class="experience-card-icon">${icon(s.icon)}</div><h2>${esc(s.title)}</h2><p>${esc(s.description)}</p><button class="experience-card-button" type="button" data-open="${s.id}">${i===3?'Xem cách xử lý':'Bắt đầu trải nghiệm'} <span aria-hidden="true">→</span></button></article>`).join('')}</div><p class="experience-footnote">Mỗi tình huống là một ví dụ để cả nhà cùng tìm hiểu. Ông bà có thể chọn bất kỳ nội dung nào để bắt đầu.</p>`
  experienceRoot.style.setProperty('--experience-scale', 1 + fontStep * .1)
  if (focus) {window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
}
function showSituation(id, focus = true) {
 const s = situations.find(x=>x.id===id); if(!s) return
 if (id === 'tin-nhan') { showMessageStory(focus); return }
 if (id === 'cuoc-goi') { showGiftStory(focus); return }
 if (id === 'can-ho-tro') { showRecoveryStory(focus); return }
 currentSituation = s
 const help = s.id==='can-ho-tro' ? `<aside class="urgent-help"><h2>Nếu ông bà đang gặp tình huống này</h2><ol><li><strong>Dừng lại:</strong> Không chuyển thêm tiền hoặc làm theo yêu cầu đáng ngờ.</li><li><strong>Liên hệ ngay ngân hàng:</strong> Nếu đã chuyển tiền hoặc lộ thông tin ngân hàng, gọi số chính thức trên ứng dụng hoặc mặt sau thẻ, nhờ kiểm tra và hỗ trợ.</li><li><strong>Nhờ người thân hỗ trợ:</strong> Giữ lại tin nhắn và chứng từ giao dịch. Trình báo công an khi có dấu hiệu lừa đảo.</li></ol><p>Nếu đã lộ mật khẩu hoặc mã xác nhận, liên hệ ngay đơn vị liên quan qua kênh chính thức để được hướng dẫn bảo vệ tài khoản.</p></aside>`:''
 experienceRoot.innerHTML = `<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div><header class="detail-intro"><div class="experience-card-icon detail-icon">${icon(s.icon)}</div><div><span class="eyebrow">CÙNG TRẢI NGHIỆM</span><h1 tabindex="-1">${esc(s.title)}</h1><p>${esc(s.instruction)}</p></div></header>${help}<div class="activity-wrap"><div class="activity-label"><div><span>${esc(s.label)}</span><h2>${esc(s.sender)}</h2></div><span class="activity-label-note">Chạm vào từng ô</span></div><div class="statement-list">${s.items.map((item,i)=>`<div class="statement"><button type="button" class="statement-button" aria-expanded="false" aria-controls="explanation-${i}" data-statement="${i}"><span>${esc(item[0])}</span><span class="statement-cue" aria-hidden="true">›</span></button><div class="statement-explanation" id="explanation-${i}" hidden><strong>Điều cần biết</strong><p>${esc(item[1])}</p></div></div>`).join('')}</div><div class="activity-controls"><button type="button" data-hint>Gợi ý</button><button type="button" data-answer>Xem lời giải</button><button type="button" data-reset>Làm lại</button></div><div class="activity-result" role="status" hidden></div></div><aside class="experience-reminder"><span class="reminder-leaf" aria-hidden="true">✿</span><div><h2>Cả nhà mình cùng nhớ</h2><p>${esc(s.reminder)}</p></div></aside><button class="experience-back detail-bottom" type="button" data-back>← Quay lại các tình huống</button>`
 experienceRoot.style.setProperty('--experience-scale', 1 + fontStep * .1)
 if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
}
experienceRoot.addEventListener('click', event => {
 const button=event.target.closest('button'); if(!button)return
 if(button.dataset.open) showSituation(button.dataset.open)
 else if(button.hasAttribute('data-back')) showExperienceList(true)
 else if(button.hasAttribute('data-chat')) selectChat(Number(button.dataset.chat),button)
 else if(button.hasAttribute('data-chat-hint')) { const box=experienceRoot.querySelector('.chat-control-result');box.hidden=false;box.innerHTML='<strong>Gợi ý cho bà</strong><p>Bà hãy chú ý lời nhắn nào khiến mình phải vội vàng hoặc không thể gọi lại nhé.</p>'; }
 else if(button.hasAttribute('data-chat-answer')) { const box=experienceRoot.querySelector('.chat-control-result');box.hidden=false;box.innerHTML='<strong>Cùng bà nhìn lại</strong><p>Yêu cầu chuyển tiền gấp, gửi tài khoản nhận tiền và dặn không gọi lại đều cần kiểm tra. Tên và ảnh đại diện quen thuộc chưa đủ để xác minh người nhắn.</p>'; }
 else if(button.hasAttribute('data-chat-reset')) { showMessageStory(false);experienceRoot.querySelector('.chat-window').scrollIntoView({block:'start'});experienceRoot.querySelector('[data-chat]').focus({preventScroll:true}) }
 else if(button.dataset.size){fontStep=Math.min(3,Math.max(0,fontStep+(button.dataset.size==='larger'?1:-1)));experienceRoot.style.setProperty('--experience-scale',1+fontStep*.1)}
 else if(button.hasAttribute('data-statement')){const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));document.getElementById(button.getAttribute('aria-controls')).hidden=open;button.classList.add('visited');button.querySelector('.statement-cue').textContent=open?'›':'−'}
 else if(button.hasAttribute('data-reset')) {showSituation(currentSituation.id,false);experienceRoot.querySelector('.activity-label').scrollIntoView({block:'start'});experienceRoot.querySelector('.statement-button').focus({preventScroll:true})}
 else if(button.hasAttribute('data-hint')||button.hasAttribute('data-answer')){let result=experienceRoot.querySelector('.activity-result');result.textContent=(button.hasAttribute('data-hint')?'Gợi ý: '+currentSituation.hint:'Lời giải: '+currentSituation.answer);result.hidden=false}
})
const chatLines = [
 {who:'account',name:'Tài khoản “Cháu yêu”',text:'Bà ơi, con đây ạ.',note:'Đây là lời chào. Tên và ảnh đại diện quen thuộc chưa đủ để biết chắc người nhắn là ai.'},
 {who:'grandma',name:'Bà',text:'Ừ, bà nghe đây con.',note:'Bà đang trả lời tin nhắn. Mình cùng xem người nhắn nói gì tiếp theo nhé.'},
 {who:'account',name:'Tài khoản “Cháu yêu”',text:'Con đang cần tiền gấp, bà chuyển giúp con nhé!',note:'Lời nhắn gấp gáp có thể khiến mình lo lắng và vội làm theo. Bà hãy bình tĩnh kiểm tra trước khi chuyển tiền.'},
 {who:'grandma',name:'Bà',text:'Con có chuyện gì vậy?',note:'Bà muốn biết chuyện gì xảy ra. Để xác minh, bà nên gọi cho cháu qua số điện thoại đã biết.'},
 {who:'account',name:'Tài khoản “Cháu yêu”',text:'Bà chuyển vào tài khoản này giúp con nha.',note:'Số tài khoản được gửi qua tin nhắn chưa đủ để xác minh người nhắn. Hãy gọi lại cho người thân trước khi chuyển tiền.'},
 {who:'account',name:'Tài khoản “Cháu yêu”',text:'Bà đừng gọi cho con, con đang bận!',note:'Người nhắn dặn không gọi lại là điều cần chú ý. Bà hãy chủ động gọi cho cháu qua số quen thuộc hoặc hỏi thêm người thân.'}
]
function showMessageStory(focus=true){
 currentSituation=situations[0]
 experienceRoot.innerHTML=`<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div>
 <header class="story-heading"><span class="eyebrow">CÙNG TRẢI NGHIỆM · TÌNH HUỐNG 01</span><h1 tabindex="-1">Tin nhắn bất ngờ</h1><p>Cùng bà đọc cuộc trò chuyện và tìm điều cần kiểm tra nhé!</p></header>
 <div class="story-stage"><section class="story-chat" aria-label="Cuộc trò chuyện mẫu"><div class="story-chat-top"><div class="chat-avatar account-avatar" aria-hidden="true"></div><div><strong>Cháu yêu</strong><span>Tài khoản hiển thị · Tin nhắn mẫu</span></div><div class="chat-badge">Đoạn chat giả lập</div></div><p class="chat-prompt"><span aria-hidden="true">☝</span> Chạm vào từng tin nhắn để cùng bà tìm hiểu</p><div class="chat-window">${chatLines.map((line,i)=>`<div class="chat-row ${line.who}"><div class="chat-avatar ${line.who==='grandma'?'grandma-avatar':'account-avatar'}" aria-hidden="true"></div><div class="chat-message"><span class="chat-sender">${esc(line.name)}</span><button type="button" class="chat-bubble" data-chat="${i}" aria-pressed="false">${esc(line.text)}<span class="bubble-touch" aria-hidden="true"> ✧</span></button></div></div>`).join('')}</div><div class="chat-actions"><button type="button" data-chat-hint>Gợi ý</button><button type="button" data-chat-answer>Xem lời giải</button><button type="button" data-chat-reset>Làm lại</button></div><div class="chat-control-result chat-inline-feedback" role="status" hidden></div></section>
 <aside class="story-guide"><div class="guide-characters"><div class="guide-glow"></div><img class="guide-grandma" src="assets/ba.png" alt=""><img class="guide-child" src="assets/chau.png" alt=""></div><div class="guide-copy"><span class="guide-kicker">CON CÙNG BÀ</span><h2>Mình cùng kiểm tra nhé!</h2><div class="chat-feedback" role="status"><strong>Bà ơi, mình cùng xem nào!</strong><p>Bà hãy chạm vào một tin nhắn trong cuộc trò chuyện. Con sẽ cùng bà tìm hiểu nhé.</p></div><p class="guide-safety">🌿 Tin nhắn là giả lập. Tên và ảnh đại diện quen thuộc vẫn cần được kiểm tra.</p></div></aside></div><div class="story-reminder"><strong>Điều cả nhà mình cùng nhớ</strong><p>Trước khi chuyển tiền, hãy gọi trực tiếp cho người thân qua số điện thoại đã biết.</p></div>`
 experienceRoot.style.setProperty('--experience-scale',1+fontStep*.1)
 if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
}
function selectChat(i,button){
 const line=chatLines[i];if(!line)return
 experienceRoot.querySelectorAll('[data-chat]').forEach(el=>el.setAttribute('aria-pressed','false'))
 button.setAttribute('aria-pressed','true')
 const box=experienceRoot.querySelector('.chat-feedback');box.innerHTML='<strong>Con cùng bà kiểm tra nhé!</strong><p>'+esc(line.note)+'</p>'
 if(matchMedia('(max-width: 760px)').matches){
   const old=experienceRoot.querySelector('.chat-message .chat-inline-feedback');if(old)old.remove()
   const note=document.createElement('div');note.className='chat-inline-feedback';note.innerHTML='<strong>Con cùng bà kiểm tra nhé!</strong><p>'+esc(line.note)+'</p>';button.parentNode.append(note)
 }
}
window.addEventListener('hashchange',()=>{if(location.hash==='#cung-trai-nghiem')showExperienceList()})
document.querySelectorAll('a[href="#cung-trai-nghiem"]').forEach(link=>{
 link.addEventListener('click',()=>{if(location.hash==='#cung-trai-nghiem')showExperienceList(true)})
})
showExperienceList()
