// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  import { getAuth , onAuthStateChanged , createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyA5dWlQYyFdGWTlRXLOfgNZk1YzHqQDHQ4",
    authDomain: "ecommerce-63c6d.firebaseapp.com",
    projectId: "ecommerce-63c6d",
    storageBucket: "ecommerce-63c6d.firebasestorage.app",
    messagingSenderId: "675507686768",
    appId: "1:675507686768:web:b985e00b64d0637e1693b5",
    measurementId: "G-JYQVTF7X78"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  console.log(auth);
  


let signUpEmail = document.getElementById('signUpEmail')
let signUpPassword = document.getElementById('signUpPassword')
let signUpBtn = document.getElementById('signUpBtn')
let signInEmail = document.getElementById('signInEmail')
let signInPassword = document.getElementById('signInPassword')
let signInBtn = document.getElementById('signInBtn')

console.log(signInBtn);

onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    window.location.href = 'home.html'
    // ...
  } else {
    // User is signed out
    // ...
  }
});

signUpBtn.addEventListener('click',function(e){
    e.preventDefault()
    createUserWithEmailAndPassword(auth, signUpEmail.value, signUpPassword.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
    // ..
  });

})