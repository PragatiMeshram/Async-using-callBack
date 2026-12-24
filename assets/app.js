 const cl = console.log;

 const loginForm = document.getElementById('loginForm')
 const emailControl = document.getElementById('email')
 const passwordControl = document.getElementById('password')

 function snackBar(msg,icon){     // msg success or error show
     Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
     })
 }

function redirectToDashBoard(){
   // cl('redirectToDashBoard')
      window.location.href = './assets/dashboard.html'
}
// call redirectToDashBoard() function when login API is successful

function login(eve){
    eve.preventDefault()
    // API :: Asynchronous JS :: Non-Blocking in nature
    // we are mock to synchronous function
    setTimeout(()=>{
     // success or error
     let email = emailControl.value;
     let password = passwordControl.value;
     let success =(email == 'zen@gmail.com' && password == 'zen123')
    if(success){                                  
        let res = {
         msg : `Login Successfully !!!`,    
         token : "JWT Token",
         userRole : "Admin"
           }                       //msg from backend
          snackBar(res.msg,'success');
         loginForm.reset()
         redirectToDashBoard()
     }else{
         snackBar(`Invalid email or password`,'error')
     }
    },500);
}

 loginForm.addEventListener("submit",login)