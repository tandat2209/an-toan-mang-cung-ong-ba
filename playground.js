const playgroundGames = {
 match: { title:'Ghép đôi an toàn', description:'Cùng tìm cách xử lý phù hợp với mỗi tình huống nhé!', url:'https://ghep-doi-an-toan-so.orderlycandy64.chatgpt.site/' },
 memory: { title:'Lật thẻ – Ghi nhớ an toàn', description:'Lật hai thẻ giống nhau và cùng ghi nhớ những điều an toàn.', url:'https://lat-the-ghi-nho-an-toan.orderlycandy64.chatgpt.site/' },
 sort: { title:'Kéo thả – Chọn hành động an toàn', description:'Cùng chọn đâu là hành động an toàn hoặc không an toàn.', url:'https://keo-tha-chon-an-toan.orderlycandy64.chatgpt.site/' },
 eggs: { title:'Bắn trứng – Phá bẫy số', description:'Tìm tình huống và chọn giải pháp an toàn để phá bẫy.', url:'https://ban-trung-pha-bay-so.orderlycandy64.chatgpt.site/' }
}
const playgroundList = document.querySelector('#game-list')
const playgroundDetail = document.querySelector('#game-detail')
const playgroundFrame = document.querySelector('#safety-game')
const playgroundIntro = document.querySelector('.playground-intro')
let lastPlaygroundButton = null
function showGameList(focus=false) {
 playgroundDetail.hidden=true
 playgroundList.hidden=false
 playgroundIntro.hidden=false
 playgroundFrame.removeAttribute('src')
 if(focus){ const target=lastPlaygroundButton||playgroundList.querySelector('h2');if(!target.hasAttribute('tabindex')&&target.tagName!=='BUTTON')target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'center'}) }
}
function openPlaygroundGame(id, source) {
 const game=playgroundGames[id];if(!game)return
 lastPlaygroundButton=source
 document.querySelector('#game-title').textContent=game.title
 document.querySelector('#game-description').textContent=game.description
 document.querySelector('#game-external').href=game.url
 playgroundFrame.title='Trò chơi '+game.title
 playgroundFrame.src=game.url
 playgroundList.hidden=true
 playgroundIntro.hidden=true
 playgroundDetail.hidden=false
 window.scrollTo(0,0)
 document.querySelector('#game-title').focus({preventScroll:true})
}
playgroundList.addEventListener('click',event=>{const button=event.target.closest('[data-play-game]');if(button)openPlaygroundGame(button.dataset.playGame,button)})
document.querySelector('#game-return').addEventListener('click',()=>showGameList(true))
window.addEventListener('hashchange',()=>{if(location.hash==='#san-choi-an-toan-so')showGameList();else if(playgroundFrame.hasAttribute('src'))playgroundFrame.removeAttribute('src')})
document.querySelectorAll('a[href="#san-choi-an-toan-so"]').forEach(link=>link.addEventListener('click',()=>{if(location.hash==='#san-choi-an-toan-so')showGameList(true)}))
