const memoryHome=document.querySelector('.hero')
const memoryHeading=document.querySelector('.topic-heading')
const memoryNav=document.querySelector('#topic-nav')
const videoShowcase=document.createElement('section')
videoShowcase.className='video-showcase'
videoShowcase.setAttribute('aria-labelledby','video-showcase-title')
videoShowcase.innerHTML=`<div class="video-showcase-heading"><h2 id="video-showcase-title">Video tuyên truyền</h2><p>Cùng xem những câu chuyện gần gũi để cả nhà an toàn hơn trên mạng.</p></div>
 <div class="video-showcase-grid">
  <article class="video-choice video-choice-first"><div class="video-choice-art" aria-hidden="true"><span>▶</span></div><div class="video-choice-copy"><span class="video-choice-label">VIDEO 1</span><h3>Quà tặng hay cái bẫy?</h3><p>Cùng bà tìm hiểu một lời mời nhận quà đáng ngờ.</p><button type="button" id="open-safety-video">Xem video <span aria-hidden="true">→</span></button></div></article>
  <article class="video-choice video-choice-second"><div class="video-choice-art" aria-hidden="true"><span>▶</span></div><div class="video-choice-copy"><span class="video-choice-label">VIDEO 2</span><h3>Một cú chạm – Ngàn hệ lụy</h3><p>Cùng kiểm chứng thông tin trước khi chia sẻ.</p><button type="button" id="open-sharing-video">Xem video <span aria-hidden="true">→</span></button></div></article>
 </div>`
memoryHeading.before(videoShowcase)
const videoView=document.createElement('section')
videoView.className='video-watch'
videoView.hidden=true
videoView.innerHTML=`<button type="button" class="memory-back video-watch-back">← Quay lại Góc ghi nhớ</button><h1 tabindex="-1">Quà tặng hay cái bẫy?</h1><p>Cùng bà tìm hiểu một lời mời nhận quà đáng ngờ.</p><video controls playsinline preload="metadata" poster="assets/qua-tang-video.jpg"><source src="assets/qua-tang-hay-cai-bay.mp4" type="video/mp4">Trình duyệt không hỗ trợ phát video.</video><p class="video-unavailable" hidden>Video chưa tải được. Vui lòng thử lại sau.</p>`
memoryNav.after(videoView)
const showMemoryLanding=()=>{memoryHome.hidden=false;videoShowcase.hidden=false;memoryHeading.hidden=false;memoryNav.hidden=false;videoView.hidden=true;videoView.querySelector('video').pause();memoryBack.classList.add('hidden');memoryViews.forEach(v=>v.classList.add('hidden'))}
function openVideo(title, description, src, poster){
 const player=videoView.querySelector('video');player.pause();player.poster=poster;player.querySelector('source').src=src;player.load();
 videoView.querySelector('.video-unavailable').hidden=true;videoView.querySelector('h1').textContent=title;videoView.querySelector('p').textContent=description;
 memoryHome.hidden=true;videoShowcase.hidden=true;memoryHeading.hidden=true;memoryNav.hidden=true;memoryBack.classList.add('hidden');memoryViews.forEach(v=>v.classList.add('hidden'));videoView.hidden=false;window.scrollTo(0,0);videoView.querySelector('h1').focus({preventScroll:true})
}
videoShowcase.querySelector('#open-safety-video').addEventListener('click',()=>openVideo('Quà tặng hay cái bẫy?','Cùng bà tìm hiểu một lời mời nhận quà đáng ngờ.','assets/qua-tang-hay-cai-bay.mp4?v=2','assets/qua-tang-video.jpg?v=2'))
videoShowcase.querySelector('#open-sharing-video').addEventListener('click',()=>openVideo('Một cú chạm – Ngàn hệ lụy','Cùng kiểm chứng thông tin trước khi chia sẻ.','assets/mot-cu-cham-ngan-he-luy.mp4','assets/mot-cu-cham-video.jpg'))
videoView.querySelector('video').addEventListener('error',()=>{videoView.querySelector('.video-unavailable').hidden=false},true)
videoView.querySelector('.video-watch-back').addEventListener('click',()=>{showMemoryLanding();window.scrollTo(0,0);videoShowcase.querySelector('h2').setAttribute('tabindex','-1');videoShowcase.querySelector('h2').focus({preventScroll:true})})
const memoryViews=[...document.querySelectorAll('.topic-view')]
const memoryBack=document.createElement('button')
memoryBack.className='memory-back hidden'
memoryBack.textContent='← Quay lại chọn chủ đề'
memoryNav.after(memoryBack)
memoryViews.forEach(view=>{
 const parts=[...view.children]
 const sections=[['video',parts[9],parts[10]],['cards',parts[1],parts[2]],['flip',parts[3],parts[4]],['love',parts[5],parts[6]],['posters',parts[7],parts[8]]]
 sections.forEach(([type,heading,content])=>{
  if(type==='video'){heading.hidden=true;content.hidden=true}
  const section=document.createElement('section');section.className='resource-block resource-'+type
  if(type==='video')section.hidden=true
  section.append(heading,content);view.append(section)
 })
})
function openMemoryTopic(button){
 show(button);memoryHome.hidden=true;videoShowcase.hidden=true;memoryHeading.hidden=true;memoryNav.hidden=true;memoryBack.classList.remove('hidden')
 window.scrollTo(0,0);const v=document.querySelector('#'+button.dataset.tab+'-view');v.focus({preventScroll:true})
}
tabs.forEach(button=>{button.onclick=()=>openMemoryTopic(button)})
memoryBack.onclick=()=>{showMemoryLanding();window.scrollTo(0,0);memoryHeading.querySelector('h2').setAttribute('tabindex','-1');memoryHeading.querySelector('h2').focus({preventScroll:true})}
memoryViews.forEach(v=>v.classList.add('hidden'))
