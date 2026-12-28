/* Hai mục được trình bày trực tiếp trong website để dùng chung thanh cuộn. */
const memoryRoot = document.querySelector('#memory-page')
const directoryRoot = document.querySelector('#directory')
const wardDirectory = 'https://camle.danang.gov.vn/vi/danh-ba-dien-thoai'
const clinicSource = 'https://soyte.danang.gov.vn/documents/131507/1902005/1231-SYT-Tram%2BY%2Bte%2Bphuong%2BCam%2BLe.pdf/0f3f0b57-139d-77ae-cbe7-adbd504e585c?t=1757414180219#page=2'

const memoryTopics = [
  {id:'account', icon:'🔐', title:'Giữ an toàn tài khoản', description:'Mật khẩu, mã xác nhận và thông tin cá nhân', color:'blue', cards:[
    ['🔑','Giữ kín mật khẩu và mã OTP','Không đọc hoặc gửi mã xác nhận, mật khẩu cho người khác, kể cả người tự xưng là nhân viên.'],
    ['📱','Cẩn thận với đường link lạ','Đừng vội mở đường link được gửi bất ngờ. Hãy tự mở ứng dụng hoặc trang chính thức để kiểm tra.'],
    ['🧩','Kiểm tra trước khi cài ứng dụng','Chỉ cài ứng dụng từ nguồn đáng tin cậy; không cấp quyền điều khiển điện thoại cho người lạ.'],
    ['🪪','Giữ kín thông tin cá nhân','Không điền số căn cước, ngày sinh hay thông tin tài khoản vào biểu mẫu chưa được xác minh.']
  ]},
  {id:'scams', icon:'🛡️', title:'Nhận biết và tránh lừa đảo', description:'Bình tĩnh kiểm tra trước khi chuyển tiền', color:'orange', cards:[
    ['📞','Gọi lại trước khi chuyển tiền','Tự gọi cho người thân qua số đã lưu để xác minh, kể cả khi tin nhắn dùng tên và ảnh quen thuộc.'],
    ['🎁','Cẩn thận khi được báo có quà','Lời hứa tặng quà rồi yêu cầu đóng phí trước là dấu hiệu cần cảnh giác. Hãy kiểm tra qua kênh chính thức.'],
    ['⏰','Càng bị giục, càng cần bình tĩnh','Nếu ai đó giục làm ngay, dọa nạt hoặc bảo giữ bí mật, hãy dừng lại và hỏi người thân tin cậy.'],
    ['🤝','Nghi bị lừa? Hãy tìm hỗ trợ','Dừng chuyển tiền; nếu liên quan tài khoản, gọi ngay ngân hàng qua kênh chính thức và trình báo công an.']
  ]},
  {id:'verify', icon:'📰', title:'Kiểm tra trước khi chia sẻ', description:'Xem nguồn, ngày đăng và đối chiếu thông tin', color:'green', cards:[
    ['🔎','Xem ai đăng và đăng khi nào','Kiểm tra tên cơ quan, địa chỉ trang và thời gian đăng trước khi tin hoặc chia sẻ.'],
    ['📚','Đối chiếu với nguồn chính thức','Tự tìm thông tin trên trang của cơ quan liên quan hoặc báo chí đáng tin cậy.'],
    ['🖼️','Ảnh và giọng nói cũng cần kiểm tra','Hình ảnh, video và giọng nói có thể bị cắt ghép hoặc giả mạo; hãy xác minh thêm.'],
    ['💬','Chưa chắc đúng, chưa chia sẻ','Hỏi người thân nếu còn băn khoăn và chờ kiểm chứng trước khi gửi cho người khác.']
  ]}
]

memoryRoot.innerHTML = `<a class="experience-back" href="#trang-chu">← Về trang chủ</a>
  <header class="useful-intro memory-intro"><div><span class="eyebrow">CẢ NHÀ CÙNG GHI NHỚ</span><h1 tabindex="-1">Góc ghi nhớ</h1><p>Mỗi ngày một điều nhỏ, cả nhà thêm an tâm trên mạng.</p></div><img src="assets/chau.png" alt="" aria-hidden="true"></header>
  <div class="useful-heading"><h2>Hôm nay mình muốn ghi nhớ điều gì?</h2><p>Chọn một chủ đề để xem lời nhắc nhé.</p></div>
  <div class="memory-tabs" role="group" aria-label="Chọn chủ đề ghi nhớ">${memoryTopics.map((t,i)=>`<button type="button" class="memory-tab ${t.color}" data-memory="${t.id}" aria-pressed="${i===0}"><span class="memory-tab-icon" aria-hidden="true">${t.icon}</span><span><strong>${t.title}</strong><small>${t.description}</small><span class="selected-label">Đang xem</span></span></button>`).join('')}</div>
  <div id="memory-content"></div><div class="family-note"><img src="assets/chau.png" alt=""><div><strong>Một lời nhắn từ con cháu</strong><p>Ông bà ơi, nếu thấy điều gì làm mình băn khoăn, hãy gọi cho con cháu để cả nhà cùng kiểm tra nhé!</p></div></div>
  <section class="print-card"><div><span class="eyebrow">DÀNH CHO CẢ NHÀ</span><h2>Tờ ghi nhớ an toàn</h2><p>Những lời nhắc ngắn để cả nhà cùng xem và in ra khi cần.</p></div><button type="button" id="print-memory">🖨️ In tờ ghi nhớ</button></section>
  <div class="print-only"><h1>Những điều cả nhà cùng nhớ</h1>${memoryTopics.map(t=>`<h2>${t.title}</h2><ul>${t.cards.map(c=>`<li><strong>${c[1]}:</strong> ${c[2]}</li>`).join('')}</ul>`).join('')}</div>`
const memoryContent = document.querySelector('#memory-content')
function selectMemory(id){
  const topic=memoryTopics.find(t=>t.id===id) || memoryTopics[0]
  memoryRoot.querySelectorAll('[data-memory]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.memory===topic.id)))
  memoryContent.innerHTML=`<section class="memory-section"><div class="section-heading"><span class="section-symbol ${topic.color}" aria-hidden="true">${topic.icon}</span><div><h2>${topic.title}</h2><p>${topic.description}</p></div></div><div class="memory-grid">${topic.cards.map(c=>`<article class="memory-card ${topic.color}"><span class="memory-card-icon" aria-hidden="true">${c[0]}</span><div><h3>${c[1]}</h3><p>${c[2]}</p></div></article>`).join('')}</div>${topic.id==='scams'?'<a class="useful-link" href="#dia-chi-so-an-toan">Xem địa chỉ hỗ trợ khi cần →</a>':''}</section>`
}
memoryRoot.addEventListener('click',e=>{const button=e.target.closest('[data-memory]');if(button)selectMemory(button.dataset.memory)})
document.querySelector('#print-memory').addEventListener('click',()=>window.print())
selectMemory('account')

const groups = [
 {id:'urgent',icon:'🛡️',name:'Báo lừa đảo',description:'Công an, ngân hàng và cảnh báo',color:'orange'},
 {id:'health',icon:'🏥',name:'Y tế – bảo hiểm',description:'Trạm y tế, BHYT và BHXH',color:'green'},
 {id:'services',icon:'🏛️',name:'Giấy tờ – dịch vụ công',description:'Thủ tục và cơ quan hành chính',color:'blue'},
 {id:'bank',icon:'🏦',name:'Ngân hàng',description:'Ngân hàng và vốn chính sách',color:'peach'},
 {id:'news',icon:'📰',name:'Thông tin chính thống',description:'Tin tức và thông báo từ cơ quan',color:'purple'},
 {id:'local',icon:'📍',name:'Hỗ trợ tại Cẩm Lệ',description:'Danh bạ và kênh hỗ trợ địa phương',color:'yellow'}
]
const places = [
 {group:['urgent','local'],name:'Công an phường Cẩm Lệ',description:'Liên hệ khi cần trình báo hoặc hỏi thông tin tại địa phương.',address:'06 Nguyễn Nhàn, phường Cẩm Lệ, Đà Nẵng',phone:'0236 367 5248',url:wardDirectory,label:'Xem danh bạ phường',note:'Điện thoại cơ quan theo danh bạ phường; danh bạ không nêu thời gian trực.',keys:'công an lừa đảo lừa gạt bị lừa trình báo mất tiền chuyển tiền'},
 {group:['urgent'],name:'Bộ Công an – cảnh báo lừa đảo',description:'Đọc cảnh báo về các thủ đoạn lừa đảo trên mạng.',url:'https://bocongan.gov.vn/bai-viet/nang-cao-canh-giac-truoc-25-kich-ban-lua-dao-tren-khong-gian-mang-nam-2026-1788865614',label:'Xem cảnh báo',keys:'lừa đảo giả mạo cảnh báo'},
 {group:['urgent'],name:'Phản ánh cuộc gọi, tin nhắn rác',description:'Xem hướng dẫn phản ánh cuộc gọi và tin nhắn rác.',url:'https://nospam.vncert.vn/',label:'Mở trang phản ánh',keys:'cuộc gọi tin nhắn rác'},
 {group:['services','local'],name:'Trung tâm Phục vụ hành chính công phường Cẩm Lệ',description:'Hỏi về hồ sơ, giấy tờ và dịch vụ công tại phường.',address:'135 Ông Ích Đường, phường Cẩm Lệ, Đà Nẵng',url:wardDirectory,label:'Xem danh bạ phường',keys:'giấy tờ thủ tục hành chính căn cước cccd'},
 {group:['services'],name:'Cổng Dịch vụ công Quốc gia',description:'Tra cứu và thực hiện thủ tục hành chính trực tuyến.',url:'https://dichvucong.gov.vn/',label:'Mở Cổng Dịch vụ công',keys:'giấy tờ căn cước cccd thủ tục hành chính dịch vụ công'},
 {group:['services','news'],name:'Cổng thông tin điện tử Đà Nẵng',description:'Xem thông báo, chính sách và thông tin thành phố.',url:'https://danang.gov.vn/',label:'Mở cổng thông tin',keys:'đà nẵng thông báo chính sách'},
 {group:['health','local'],name:'Trạm Y tế phường Cẩm Lệ',description:'Hỏi lịch tiêm chủng và chăm sóc sức khỏe ban đầu.',address:'Tổ 10, đường Cầu Đỏ – Túy Loan, phường Cẩm Lệ, Đà Nẵng',phone:'0989 444 044',note:'Số liên hệ theo văn bản Sở Y tế năm 2025; nên xác nhận lại trước khi đến.',url:clinicSource,label:'Xem văn bản Sở Y tế',keys:'tiêm chủng trạm y tế sức khỏe khám bệnh'},
 {group:['health','local'],name:'Điểm Trạm Cẩm Lệ 1',description:'Điểm trạm thuộc Trạm Y tế phường; nên hỏi trước lịch phục vụ.',address:'28 Trần Ngọc Sương, phường Cẩm Lệ, Đà Nẵng',phone:'0989 444 044',note:'Số liên hệ chung theo văn bản Sở Y tế năm 2025.',url:clinicSource,label:'Xem văn bản Sở Y tế',keys:'tiêm chủng trạm y tế sức khỏe'},
 {group:['health','local'],name:'Điểm Trạm Cẩm Lệ 2',description:'Điểm trạm thuộc Trạm Y tế phường; nên hỏi trước lịch phục vụ.',address:'68 Lương Văn Can, phường Cẩm Lệ, Đà Nẵng',phone:'0989 444 044',note:'Số liên hệ chung theo văn bản Sở Y tế năm 2025.',url:clinicSource,label:'Xem văn bản Sở Y tế',keys:'tiêm chủng trạm y tế sức khỏe'},
 {group:['health','local'],name:'Trung tâm Y tế khu vực Cẩm Lệ',description:'Tra cứu thông tin khám chữa bệnh tại đơn vị y tế khu vực.',address:'105 Nguyễn Nhàn, phường Cẩm Lệ, Đà Nẵng',url:'https://benhandientu.moh.gov.vn/benh-vien/682/trung-tam-y-te-khu-vuc-cam-le-tp-da-nang',label:'Xem thông tin Bộ Y tế',keys:'khám bệnh sức khỏe y tế'},
 {group:['health','local'],name:'Bảo hiểm xã hội cơ sở Cẩm Lệ',description:'Hỏi thủ tục BHYT, BHXH, lương hưu và quyền lợi bảo hiểm.',address:'91 Nguyễn Phước Tần, phường Cẩm Lệ, Đà Nẵng',note:'Địa chỉ theo thông báo năm 2025; nên xác nhận trước khi đến.',url:'https://baohiemxahoi.gov.vn/pages/default.aspx',label:'Mở trang BHXH Việt Nam',source:'https://cdn.thuviennhadat.vn/upload/hinh-anh-bai-viet/NHDT/thang-10-2025/10/773.pdf',keys:'bảo hiểm bhyt bhxh mất thẻ lương hưu'},
 {group:['health'],name:'Bảo hiểm xã hội Việt Nam',description:'Tra cứu thông tin bảo hiểm xã hội và bảo hiểm y tế.',url:'https://baohiemxahoi.gov.vn/pages/default.aspx',label:'Mở trang BHXH Việt Nam',keys:'bảo hiểm bhyt bhxh mất thẻ'},
 {group:['health'],name:'Bộ Y tế',description:'Thông tin sức khỏe cộng đồng từ cơ quan y tế.',url:'https://moh.gov.vn/',label:'Mở trang Bộ Y tế',keys:'y tế sức khỏe bệnh'},
 {group:['bank','local'],name:'Tín dụng chính sách tại Cẩm Lệ',description:'Tìm hiểu chương trình vay vốn chính sách; hỏi phường về lịch và địa điểm giao dịch.',url:'https://camle.danang.gov.vn/vi/web/phuong-cam-le/w/cam-le-huong-dan-cac-chuong-trinh-tin-dung-chinh-sach-xa-hoi',label:'Xem hướng dẫn của phường',keys:'vay vốn chính sách ngân hàng'},
 {group:['bank'],name:'Ngân hàng Chính sách xã hội – Đà Nẵng',description:'Thông tin về tín dụng chính sách tại thành phố.',url:'https://vbsp.org.vn/tin-dung-chinh-sach-tai-da-nang-sau-sap-nhap-van-giu-mach-von-thong-suot.html',label:'Xem thông tin ngân hàng',keys:'vay vốn chính sách ngân hàng'},
 {group:['bank','urgent'],name:'Vietcombank',description:'Liên hệ ngân hàng và xem cảnh báo giả mạo.',phone:'1900 545 413',url:'https://www.vietcombank.com.vn/',label:'Mở trang Vietcombank',keys:'vietcombank ngân hàng chuyển tiền lừa đảo'},
 {group:['bank','urgent'],name:'BIDV',description:'Liên hệ ngân hàng và tìm hỗ trợ khách hàng cá nhân.',phone:'1900 9247',url:'https://bidv.com.vn/',label:'Mở trang BIDV',keys:'bidv ngân hàng chuyển tiền lừa đảo'},
 {group:['news','local'],name:'Cổng thông tin phường Cẩm Lệ',description:'Theo dõi hoạt động và thông báo địa phương.',url:'https://camle.danang.gov.vn/',label:'Mở cổng thông tin phường',keys:'phường cẩm lệ thông báo địa phương'},
 {group:['news'],name:'Báo Chính phủ',description:'Đọc thông tin chính sách và điều hành.',url:'https://baochinhphu.vn/',label:'Mở Báo Chính phủ',keys:'tin tức báo chính sách'},
 {group:['news','local'],name:'Báo Đà Nẵng',description:'Đọc tin tức và cảnh báo tại địa phương.',url:'https://baodanang.vn/',label:'Mở Báo Đà Nẵng',keys:'tin tức báo đà nẵng'},
 {group:['local'],name:'Danh bạ phường Cẩm Lệ',description:'Tra cứu số điện thoại của các cơ quan ở phường.',url:wardDirectory,label:'Xem danh bạ phường',keys:'danh bạ phường điện thoại'},
 {group:['local','services'],name:'Tổng đài 1022 Đà Nẵng',description:'Hỏi thông tin dịch vụ công và phản ánh; kiểm tra số liên hệ trên nguồn thành phố.',url:'https://tralien.danang.gov.vn/chuyen-doi-so/tong-dai-1022-da-nang-kenh-thong-tin-chinh-thong-hieu-qua-phuc-vu-nhan-dan-324821',label:'Xem thông tin tổng đài',keys:'1022 dịch vụ công phản ánh'},
 {group:['local'],name:'Cổng Góp ý Đà Nẵng',description:'Xem hướng dẫn gửi phản ánh, góp ý về thành phố.',url:'https://gopy.danang.gov.vn/?pageid=huongdan',label:'Xem hướng dẫn góp ý',keys:'phản ánh góp ý đà nẵng'}
]
directoryRoot.innerHTML=`<a class="experience-back" href="#trang-chu">← Về trang chủ</a><header class="useful-intro directory-hero"><div><span class="eyebrow">CÙNG ÔNG BÀ AN TÂM KẾT NỐI</span><h1 tabindex="-1">Địa chỉ số an toàn</h1><p>Tìm đúng nơi liên hệ khi cả nhà cần hỗ trợ.</p></div><img src="assets/ong.png" alt="" aria-hidden="true"></header>
 <div class="directory-reminder">🔒 Không nhập mã OTP, mật khẩu, số căn cước hoặc thông tin riêng tư vào ô tìm kiếm.</div>
 <section class="directory-search"><h2>Ông bà đang cần tìm gì?</h2><p>Chọn một nhóm bên dưới hoặc nhập từ khóa cụ thể.</p><form id="place-search"><label for="place-query">Tìm theo từ khóa</label><div class="search-row"><input id="place-query" type="search" placeholder="Ví dụ: bảo hiểm, trạm y tế, ngân hàng"><button type="submit">🔎 Tìm địa chỉ</button></div></form><div class="quick-search"><span>Chọn nhanh:</span><button type="button" data-quick="bảo hiểm">Mất thẻ BHYT</button><button type="button" data-quick="tiêm chủng">Tiêm chủng</button><button type="button" data-quick="căn cước">Làm căn cước</button><button type="button" data-quick="vay vốn">Vay vốn chính sách</button></div></section>
 <div class="useful-heading"><h2>Chọn nhóm địa chỉ</h2><p>Chạm vào nhóm phù hợp để xem thông tin.</p></div><div class="directory-groups">${groups.map(g=>`<button type="button" class="directory-group ${g.color}" data-group="${g.id}" aria-pressed="false"><span aria-hidden="true">${g.icon}</span><strong>${g.name}</strong><small>${g.description}</small></button>`).join('')}</div>
 <section class="directory-results" aria-live="polite"><div class="results-header"><h2 id="place-title">Chọn một nhóm để bắt đầu</h2><button type="button" id="show-all" hidden>Xem tất cả địa chỉ</button></div><div id="place-guidance"></div><div id="place-results" class="places-grid"></div></section>
 <section class="emergency-note"><h2>Nếu nghi ngờ mình bị lừa đảo</h2><ol><li>Dừng giao dịch, không gửi thêm tiền hay mã OTP.</li><li>Nếu liên quan đến tiền hoặc tài khoản ngân hàng, liên hệ ngay ngân hàng qua số hoặc ứng dụng chính thức.</li><li>Giữ lại tin nhắn, chứng từ và trình báo công an; nhờ người thân hỗ trợ.</li></ol><p>Không trả phí cho người tự xưng có thể lấy lại tiền bị lừa.</p></section><p class="source-note">Địa chỉ, số điện thoại và đường dẫn có thể thay đổi. Hãy đối chiếu nguồn được ghi trên từng thẻ trước khi liên hệ.</p>`
const resultsRoot=document.querySelector('#place-results'), resultTitle=document.querySelector('#place-title'), guidance=document.querySelector('#place-guidance'), query=document.querySelector('#place-query'), allButton=document.querySelector('#show-all')
function renderPlaces(items,title,group=''){
  resultTitle.textContent=title
  directoryRoot.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group)))
  allButton.hidden=false
  guidance.innerHTML=group==='urgent'?'<div class="help-banner"><strong>Nếu đã chuyển tiền hoặc lộ thông tin ngân hàng:</strong> liên hệ ngay ngân hàng đang sử dụng qua số hoặc ứng dụng chính thức; lưu bằng chứng và trình báo công an.</div>':''
  resultsRoot.innerHTML=items.length?items.map(p=>`<article class="place-card"><h3>${p.name}</h3><p>${p.description}</p>${p.address?`<p class="place-address">📍 ${p.address}</p>`:''}${p.phone?`<a class="place-phone" href="tel:${p.phone.replace(/\s/g,'')}">☎ ${p.phone}</a>`:''}${p.note?`<p class="place-note">${p.note}</p>`:''}<div class="place-actions"><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.label} ↗</a>${p.source?`<a class="source-link" href="${p.source}" target="_blank" rel="noopener noreferrer">Xem nguồn địa chỉ ↗</a>`:''}</div></article>`).join(''):'<div class="no-result">Chưa tìm thấy địa chỉ phù hợp. Cô chú hãy thử từ khóa cụ thể hơn hoặc chọn một nhóm ở trên nhé.</div>'
}
function normalize(s){return s.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim()}
function findPlaces(){
 const q=normalize(query.value)
 if(!q || q.length<3){renderPlaces([], 'Cần thêm thông tin');return}
 const words=q.split(/\s+/).filter(w=>w.length>=3 && !['toi','can','giup','muon','hoi','ve','cua','cho','ong','ba','the','mot','lam','dang','nhu','nao','bi','duoc'].includes(w))
 const matching=words.length?places.filter(p=>{const text=normalize([p.name,p.description,p.keys||''].join(' '));return words.some(w=>text.split(/[^a-z0-9]+/).includes(w))}):[]
 renderPlaces(matching, matching.length?'Địa chỉ gợi ý':'Chưa tìm thấy địa chỉ phù hợp')
}
directoryRoot.addEventListener('click',e=>{const group=e.target.closest('[data-group]');const quick=e.target.closest('[data-quick]');if(group){const g=groups.find(x=>x.id===group.dataset.group);query.value='';renderPlaces(places.filter(p=>p.group.includes(g.id)),g.icon+' '+g.name,g.id)}if(quick){query.value=quick.dataset.quick;findPlaces()}if(e.target.closest('#show-all')){query.value='';renderPlaces(places,'Tất cả địa chỉ')}})
document.querySelector('#place-search').addEventListener('submit',e=>{e.preventDefault();findPlaces()})
