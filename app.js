let btn = document.querySelector('#btn_get')
function getNum(){
    let m = document.querySelector('#m_num')
    let n = document.querySelector('#n_num')
    let k = document.querySelector('#k_num')
    let m_greh = document.querySelector('#m_greh')
    let n_greh = document.querySelector('#n_greh')
    let k_greh = document.querySelector('#k_greh')
    let m_otn_greh = document.querySelector('#m_otn_greh')
    m_otn_greh.innerHTML = m_greh.value / m.value
    let n_otn_greh = document.querySelector('#n_otn_greh')
    n_otn_greh.innerHTML = n_greh.value / n.value
    let k_otn_greh = document.querySelector('#k_otn_greh')
    k_otn_greh.innerHTML = k_greh.value / k.value
    let znachenie = document.querySelector('#znachenie_x')
    znachenie.innerHTML = 3 * (((m_otn_greh.innerHTML*1) * (n_otn_greh.innerHTML*1)) / (k_otn_greh.innerHTML*1)**2)
    let otn_x = document.querySelector('#otn_x')
    otn_x.innerHTML = 2*(k_otn_greh.innerHTML*1) + (m_otn_greh.innerHTML*1) + (n_otn_greh.innerHTML*1)
    let abs_x = document.querySelector('#abs_x')
    abs_x.innerHTML = (znachenie.innerHTML*1) * (otn_x.innerHTML*1)
}
btn.addEventListener('click', ()=>{
    getNum()
})
getNum()