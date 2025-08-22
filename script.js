// // Blasting the image after 7 seconds
// setTimeout(
//     () =>{

//     },7000
// )
//     let img_ele = document.getElementById("image")
//     let timer_id = setTimeout(function(){
//     // console.log("HAPPY BIRTHDAY!!!")
//     img_ele.src="https://media.istockphoto.com/id/955124060/photo/nuclear-bomb-explosion-mushroom-cloud.jpg?s=612x612&w=0&k=20&c=64Wac4ttC1DgBeBvCmYHWB56OyckJGNiO3AjsIe8c2c="
// }
// ,7000)


// let h2_ele=document.createElement("h2")
// let num1=Math.random()*100
// num1=Math.floor(num1)

// let num2=Math.random()*100
// num2=Math.floor(num2)
// h2_ele.textContent=`What is the output of ${num1} + ${num2} =`
// document.body.appendChild(h2_ele)

// // creating input type
// let input_ele = document.createElement("input")
// // input_ele.type="number"
// document.body.appendChild(input_ele)

// // creating a submit button
// let submit_btn = document.createElement("button")
// submit_btn.textContent="Save our country"
// submit_btn.onclick=function(){
//     // console.log(input_ele.value)
//     if(input_ele.value == num1+num2){
//         clearTimeout(timer_id)
//         img_ele.src="https://5.imimg.com/data5/SELLER/Default/2023/6/320145536/UJ/BL/QH/810622/indian-national-flag.webp"
//     }
// }
// document.body.appendChild(submit_btn)



// Get elements
    let img_ele = document.getElementById("image");
    let question_ele = document.getElementById("question");
    let input_ele = document.getElementById("answer");
    let submit_btn = document.getElementById("submit");
    let message_ele = document.getElementById("message");

    // Generate random numbers
    let num1 = Math.floor(Math.random() * 100);
    let num2 = Math.floor(Math.random() * 100);
    question_ele.textContent = `What is the output of ${num1} + ${num2} ?`;

    // Timer for blasting image
    let timer_id = setTimeout(() => {
      img_ele.src =
        "https://media.istockphoto.com/id/955124060/photo/nuclear-bomb-explosion-mushroom-cloud.jpg?s=612x612&w=0&k=20&c=64Wac4ttC1DgBeBvCmYHWB56OyckJGNiO3AjsIe8c2c=";
      message_ele.style.color = "red";
      message_ele.textContent = "⏳ Time's up! You failed to save the country!";
    }, 7000);

    // Button click event
    submit_btn.onclick = function () {
      if (input_ele.value == num1 + num2) {
        clearTimeout(timer_id);
        img_ele.src =
          "https://5.imimg.com/data5/SELLER/Default/2023/6/320145536/UJ/BL/QH/810622/indian-national-flag.webp";
        message_ele.style.color = "green";
        message_ele.textContent = "🎉 Congratulations! You saved the country!";
      } else {
        message_ele.style.color = "red";
        message_ele.textContent = "❌ Wrong answer! Try again quickly!";
      }
    };