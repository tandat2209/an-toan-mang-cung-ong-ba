const directoryLanding = document.createElement('div')
directoryLanding.className = 'directory-landing'
const directoryDetail = document.querySelector('.directory-results')
const detailBack = document.createElement('button')
detailBack.type = 'button'
detailBack.className = 'directory-detail-back'
detailBack.textContent = '← Quay lại chọn nhóm'
directoryDetail.prepend(detailBack)
const landingParts = [document.querySelector('.directory-hero'), document.querySelector('.directory-reminder'), document.querySelector('.directory-search'), document.querySelector('.directory-groups').previousElementSibling, document.querySelector('.directory-groups'), document.querySelector('.emergency-note')]
landingParts[0].before(directoryLanding)
landingParts.forEach(part => directoryLanding.append(part))
directoryDetail.hidden = true
document.querySelectorAll('.directory-group').forEach(button => {
  const label = document.createElement('span')
  label.className = 'directory-group-action'
  label.textContent = 'Xem địa chỉ →'
  button.append(label)
})
function showDirectoryDetail(){
  directoryLanding.hidden = true
  directoryDetail.hidden = false
  window.scrollTo({top:0,behavior:'auto'})
  detailBack.focus({preventScroll:true})
}
directoryRoot.addEventListener('click', e => {
  if(e.target.closest('[data-group], [data-quick]')) showDirectoryDetail()
  if(e.target.closest('.directory-detail-back')) {
    directoryDetail.hidden = true
    directoryLanding.hidden = false
    window.scrollTo({top:0,behavior:'auto'})
    document.querySelector('.directory-search h2').setAttribute('tabindex','-1')
    document.querySelector('.directory-search h2').focus({preventScroll:true})
  }
})
document.querySelector('#place-search').addEventListener('submit',showDirectoryDetail)
