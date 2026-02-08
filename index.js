let os=document.getElementById('os')
function Clear()
{
    os.value = "0" ;
}
function del()
{
    os. value=os.value.slice(0,-1)
}

function display(t1)
{    
    os. value = os.value+t1
}
function res()
{
    os. value=eval(os.value)
}
function cube()
{
    os.value= os.value*os.value*os.value
}