let input = document.getElementById('opperation')
console.log(input);
function appendvalue(a){
    input.value += a
}
function clearid(){
    input.value = ''
}
function faqsood(){
    input.value = input.value.slice(0,-1)

}
function output(){
    input.value = eval(input.value)
}


let head = document.getElementById('head')

head.addEventListener('mouseenter', ()=>{
    head.style.background = 'red'
})

head.addEventListener('mouseleave', ()=>{
    head.style.background = ''
})

input.addEventListener('mouseenter',function(){
    input.style.background = 'aqua'
})
input.addEventListener('mouseleave',function(){
    input.style.background = ''
})
// document.querySelector('body').style.background = 'red'