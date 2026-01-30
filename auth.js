const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

function register() {
  auth.createUserWithEmailAndPassword(
    email.value, password.value
  );
}

function login() {
  auth.signInWithEmailAndPassword(
    email.value, password.value
  );
}

auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("profile").style.display = "block";
    loadProfiles();
  }
});const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_ID",
  storageBucket: "YOUR_BUCKET",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

function register() {
  auth.createUserWithEmailAndPassword(
    email.value, password.value
  );
}

function login() {
  auth.signInWithEmailAndPassword(
    email.value, password.value
  );
}

auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("profile").style.display = "block";
    loadProfiles();
  }
});