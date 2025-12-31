// newsletter form validation
function validateNewsletter(e){
  e.preventDefault();
  const form=e.target; const emailField=form.querySelector("input[type='email']");
  if (!emailField.checkValidity()) { alert("Please enter a valid email address."); return false; }
  alert("Thank you! You have been subscribed.");
  emailField.value=""; return false;
}
