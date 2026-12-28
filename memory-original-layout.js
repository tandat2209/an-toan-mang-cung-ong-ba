const memoryHome=document.querySelector('.hero')
const memoryHeading=document.querySelector('.topic-heading')
const memoryNav=document.querySelector('#topic-nav')
const memoryViews=[...document.querySelectorAll('.topic-view')]
const memoryBack=document.createElement('button')
memoryBack.className='memory-back hidden'
memoryBack.textContent='← Quay lại chọn chủ đề'
memoryNav.after(memoryBack)
memoryViews.forEach(view=>{
 const parts=[...view.children]
 const sections=[['video',parts[9],parts[10]],['cards',parts[1],parts[2]],['flip',parts[3],parts[4]],['love',parts[5],parts[6]],['posters',parts[7],parts[8]]]
 sections.forEach(([type,heading,content])=>{
  if(type==='video')heading.querySelector('h3').textContent='Video tuyên truyền'
  const section=document.createElement('section');section.className='resource-block resource-'+type
  section.append(heading,content);view.append(section)
 })
})
function openMemoryTopic(button){
 show(button);memoryHome.hidden=true;memoryHeading.hidden=true;memoryNav.hidden=true;memoryBack.classList.remove('hidden')
 window.scrollTo(0,0);const v=document.querySelector('#'+button.dataset.tab+'-view');v.focus({preventScroll:true})
}
tabs.forEach(button=>{button.onclick=()=>openMemoryTopic(button)})
memoryBack.onclick=()=>{memoryHome.hidden=false;memoryHeading.hidden=false;memoryNav.hidden=false;memoryBack.classList.add('hidden');memoryViews.forEach(v=>v.classList.add('hidden'));window.scrollTo(0,0);memoryHeading.querySelector('h2').setAttribute('tabindex','-1');memoryHeading.querySelector('h2').focus({preventScroll:true})}
memoryViews.forEach(v=>v.classList.add('hidden'))
