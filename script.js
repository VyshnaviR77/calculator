const displayData = (data) =>{
    const display = document.getElementById('display')
    display.innerHTML += data
}
const clearData = () => {
  let display = document.getElementById("display");
  console.log(display.innerHTML);
  display.innerHTML = "";
};

const removeData = () => {
  let display = document.getElementById("display");
  display.innerHTML = display.innerHTML.slice(0, display.innerHTML.length - 1);
  console.log(display.innerHTML);
};

const showResult = () => {
  let display = document.getElementById("display");
  let output = document.getElementById("output");
  try {
    output.innerHTML = eval(display.innerHTML);
  } catch (err) {
    display.innerHTML = "Invalid Expression";
  }
}