function calculate(){
    const num1=parseFloat(document.getElementById("num1").value);
    const num2=parseFloat(document.getElementById("num2").value);
    const operation=document.getElementById("operation").value;
    let result;
    if(isNaN(num1)||isNaN(num2)){
        reuslt="Please enter valid numbers!!";

    }else {
        switch(operation)
        {
            case "add":
                result=num1+num2;
                break;
            case "subtract":
                result=num1-num2;
                break;
            default:
                result="Invalid position!!";
        }
    }
    document.getElementById("result").innerText="Result:"+result;
}