window.addEventListener("load", function () {    
    document.body.classList.add("loaded");
  });
  
  /*home login*/
function openPopup() {     /*To make the login popup visible.*/

  document.getElementById('loginPopup').style.display = 'flex';     /* It selects an element with the ID loginPopup and sets its style.display property to 'flex', making it visible on the screen.*/
}

function closePopup() {     /*To hide the login popup.*/

  document.getElementById('loginPopup').style.display = 'none'; /* its style.display property to 'none', hiding it from view.*/
}


function validateLogin() {   /* To check if the user has entered both email and password.*/
const loginButton = document.getElementById("loginButton");
  const email = document.getElementById('email').value;  /*It retrieves the values of the input fields with IDs email and password.*/
  const password = document.getElementById('password').value; /*It retrieves the values of the input fields with IDs email and password.*/

  if (!email || !password) {
      alert('Please verify');  /*If either field is empty, an alert prompts the user to verify their input.*/
      loginButton.textContent = "Login";

  } else {
      alert('You are logged in'); /*If both fields have values, an alert informs the user they are logged in.*/
      loginButton.innerHTML = '<img src="user-circle-solid-24.png" alt="Profile" class="profile-img" style="width:30px;">';

  }
}

  