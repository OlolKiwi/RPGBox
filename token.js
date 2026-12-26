window.pegarToken=async()=>{
  try{
    const {auth}=await import("./firebase.js");
    await auth.authStateReady();
    return auth.currentUser?await auth.currentUser.getIdToken():"";
  }catch(e){console.error(e);return""}
};
