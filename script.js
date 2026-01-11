localStorage.setItem('login_1st_student' , '676152')
localStorage.setItem('parol_1st_student' , '526167')

localStorage.setItem('login_2nd_student' , '777777')
localStorage.setItem('parol_2nd_student' , '111111')

let id = document.querySelector('.id')
let parol = document.querySelector('.parol')
let login_btn = document.querySelector('.login_btn')

login_btn.addEventListener('click', (e)=>{
    e.preventDefault()
    if (id.value === localStorage.getItem('login_1st_student') && parol.value === localStorage.getItem('parol_1st_student')){
        window.location.href = 'mars-page-1st.html'
    }
    else if(id.value === localStorage.getItem('login_2nd_student') && parol.value === localStorage.getItem('parol_2nd_student')){
        window.location.href = 'mars-page-2nd.html'
    }
})