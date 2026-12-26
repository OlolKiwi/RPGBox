const authPronto=(async()=>{
  const V="https://www.gstatic.com/firebasejs/12.0.0/";
  const {initializeApp}=await import(V+"firebase-app.js");
  const {getAuth}=await import(V+"firebase-auth.js");
  const auth=getAuth(initializeApp({ /* cole o conteúdo do firebaseConfig */ }));
  await auth.authStateReady();
  return auth;
})();
window.pegarToken=async()=>{
  try{const a=await authPronto;return a.currentUser?await a.currentUser.getIdToken():""}
  catch(e){console.error(e);return""}
};
