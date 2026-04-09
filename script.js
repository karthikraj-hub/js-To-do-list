var taskName=document.querySelector('#taskName')
var btn=document.querySelector('#btn')
var taskList=document.querySelector('#taskList')
btn.addEventListener('click',()=>{
    let temp=taskName.value;
    if(temp){
        let pEle=document.createElement('p');
        pEle.innerHTML=temp;
        pEle.addEventListener('click',()=>{
            pEle.classList.toggle('completed');
        })
        taskList.appendChild(pEle);
        taskName.value=''
    }
})