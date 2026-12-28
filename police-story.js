const policeSituation = situations.find(s => s.id === 'trung-thuong')
policeSituation.title = 'Cuộc gọi tự xưng công an'
policeSituation.description = 'Cùng ông xử lý khi có người gọi điện, nói ông liên quan đến một vụ việc.'
policeSituation.icon = 'phone'
const showOriginalSituation = showSituation
showSituation = function(id, focus = true) {
  if (id !== 'trung-thuong') return showOriginalSituation(id, focus)
  currentSituation = policeSituation
  experienceRoot.innerHTML = `<div class="experience-top"><button class="experience-back back-button" type="button" data-back>← Quay lại các tình huống</button>${controls()}</div>
  <header class="story-heading"><span class="eyebrow">CÙNG TRẢI NGHIỆM · TÌNH HUỐNG 03</span><h1 tabindex="-1">Cuộc gọi tự xưng công an</h1><p>Cùng ông lắng nghe và lựa chọn cách xử lý nhé.</p></header>
  <div class="police-layout"><section class="police-call" aria-label="Cuộc gọi mô phỏng"><div class="police-header"><span class="police-status">● &nbsp; ĐANG KẾT NỐI</span><span class="police-person" aria-hidden="true">👤</span><div><strong>Người gọi tự xưng là công an</strong><span>Cuộc gọi mô phỏng</span></div><div class="police-call-controls" aria-hidden="true"><span>◉<small>Loa</small></span><span>◌<small>Bàn phím</small></span><span class="police-end">☎<small>Kết thúc</small></span></div></div>
  <div class="police-conversation"><div class="police-line caller"><span>Người gọi</span><p>Alo, bác Nguyễn Văn An phải không ạ? Tôi gọi từ cơ quan công an. Căn cước của bác đang liên quan đến một vụ rửa tiền.</p></div><div class="police-line grandpa"><span>Ông</span><p>Trời ơi, tôi có biết chuyện gì đâu chú!</p></div><div class="police-line caller"><span>Người gọi</span><p>Bác kết bạn Zalo với tôi, chụp hai mặt căn cước gửi qua để chúng tôi kiểm tra nhé. Đây là vụ án đang điều tra, bác không được nói với ai.</p></div><div class="police-line grandpa"><span>Ông</span><p>Vậy à chú…</p></div></div></section>
  <aside class="police-illustration"><img src="assets/ong-cuoc-goi.png" alt="Ông lo lắng khi nghe điện thoại"><p>Ông đang nghe một cuộc gọi bất ngờ.</p></aside></div>
  <section class="police-choice"><h2>Nếu là ông, cô chú sẽ làm gì?</h2><button type="button" data-police-choice="a"><b>A</b> Chụp hai mặt căn cước gửi cho người gọi. <span>→</span></button><button type="button" data-police-choice="b"><b>B</b> Dừng lại, tự liên hệ công an phường để xác minh. <span>→</span></button></section>
  <section class="police-next" hidden tabindex="-1"><button type="button" data-police-return>← Thử lựa chọn trước</button><h2>Diễn biến tiếp theo</h2><p>Phần tiếp theo của lựa chọn này đang được chuẩn bị.</p></section>`
  experienceRoot.style.setProperty('--experience-scale', 1 + fontStep * .1)
  if(focus){window.scrollTo(0,0);experienceRoot.querySelector('h1').focus({preventScroll:true})}
}
experienceRoot.addEventListener('click', event => {
  const selected=event.target.closest('[data-police-choice]')
  if(selected){
    const choice=experienceRoot.querySelector('.police-choice'), next=experienceRoot.querySelector('.police-next')
    next.innerHTML=selected.dataset.policeChoice==='a'
      ? `<button type="button" data-police-return>← Thử lựa chọn trước</button><h2>Ông đã gửi ảnh căn cước</h2><p>📷 Ông chụp và gửi hai mặt căn cước cho người gọi.</p><p><em>Vài hôm sau, ông nhận được một cuộc gọi khác.</em></p><p><strong>Người gọi:</strong> Chào bác, chúng tôi gọi để xác minh một hồ sơ đăng ký vay tiền mang thông tin của bác.</p><p><strong>Ông:</strong> Vay tiền ư? Tôi có đăng ký vay đâu!</p><div class="police-subchoice"><h2>Ông sẽ làm gì?</h2><button type="button" data-police-loan="follow">A. Làm theo hướng dẫn của người gọi để “hủy khoản vay”.</button><button type="button" data-police-loan="verify">B. Dừng cuộc gọi, kể với người thân và tự liên hệ đơn vị qua số chính thức để kiểm tra.</button></div>`
      : `<button type="button" data-police-return>← Thử lựa chọn trước</button><h2>Ông dừng cuộc gọi để kiểm tra</h2><p>📞 Ông tự liên hệ công an phường qua số chính thức.</p><p><strong>Ông:</strong> Tôi vừa nhận được cuộc gọi nói tôi liên quan đến vụ án và yêu cầu gửi ảnh căn cước. Nhờ các chú kiểm tra giúp tôi.</p><p><strong>Cán bộ công an:</strong> Bác đã làm đúng khi dừng lại để xác minh. Bác không gửi ảnh căn cước hoặc làm theo yêu cầu của người gọi đó nhé.</p><div class="police-result-note"><strong>Ông đã chủ động xác minh</strong><p>Khi nhận cuộc gọi đáng ngờ, hãy bình tĩnh ngắt máy và tự liên hệ cơ quan công an qua kênh chính thức hoặc đến trực tiếp.</p></div>`
    choice.hidden=true;next.hidden=false;next.scrollIntoView({block:'start'});next.focus({preventScroll:true})
  }
  if(event.target.closest('[data-police-return]')){
    const choice=experienceRoot.querySelector('.police-choice');experienceRoot.querySelector('.police-next').hidden=true;choice.hidden=false;choice.scrollIntoView({block:'start'});choice.querySelector('button').focus({preventScroll:true})
  }
})
experienceRoot.addEventListener('click',event=>{
 const next=experienceRoot.querySelector('.police-next');if(!next)return
 const loan=event.target.closest('[data-police-loan]'),fee=event.target.closest('[data-police-fee]')
 if(loan){
  const panel=experienceRoot.querySelector('.police-subchoice')
  panel.innerHTML=loan.dataset.policeLoan==='follow'
   ? `<h2>Cuộc gọi tiếp tục</h2><p><strong>Người gọi:</strong> Muốn hủy hồ sơ này, bác cần chuyển một khoản phí xác minh. Hủy xong chúng tôi sẽ trả lại tiền.</p><p><strong>Ông:</strong> Tôi không vay mà… Sao lại phải đóng phí nữa?</p><h2>Ông sẽ làm gì?</h2><button type="button" data-police-fee="pay">A. Chuyển phí theo yêu cầu.</button><button type="button" data-police-fee="stop">B. Dừng lại và tự kiểm tra.</button>`
   : `<h2>Ông dừng lại để kiểm tra</h2><p>Ông nhờ người thân và tự liên hệ đơn vị qua số chính thức để hỏi về thông tin vừa nhận được.</p><div class="police-result-note"><strong>Ông chưa chuyển tiền</strong><p>Cuộc gọi báo có hồ sơ vay cũng có thể là giả. Ông nên lưu lại thông tin, trình báo công an về việc đã gửi ảnh căn cước và kiểm tra qua kênh chính thức.</p></div>`
 }
 if(fee){
  const panel=experienceRoot.querySelector('.police-subchoice')
  panel.innerHTML=fee.dataset.policeFee==='pay'
   ? `<h2>Ông đã chuyển phí</h2><p>💳 Chuyển tiền thành công.</p><p>Một lúc sau, ông gọi lại nhưng không liên lạc được. Ông nghi mình đã bị lừa.</p><div class="police-result-note"><strong>Việc cần làm ngay</strong><p>Liên hệ ngân hàng qua kênh chính thức, lưu chứng từ và tin nhắn, nhờ người thân hỗ trợ và trình báo công an.</p></div>`
   : `<h2>Ông dừng lại để kiểm tra</h2><p>Ông không chuyển phí, nhờ người thân và tự liên hệ đơn vị liên quan qua số chính thức.</p><div class="police-result-note"><strong>Ông đã dừng trước khi chuyển tiền</strong><p>Hãy lưu lại thông tin và trình báo công an về việc đã gửi ảnh căn cước.</p></div>`
 }
 if(loan||fee){next.scrollIntoView({block:'start'});next.focus({preventScroll:true})}
})
showExperienceList()
