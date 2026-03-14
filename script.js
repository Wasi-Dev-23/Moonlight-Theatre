document.getElementById("menu").addEventListener("click",function(){
  let abc =  document.getElementById("mob")
  abc.classList.toggle("mobile-nav")
  abc.classList.toggle("Links")
})

function getLocation(){
  navigator.geolocation.getCurrentPosition((position)=>{

    var mylatitude = position.coords.latitude;
    var mylongitude = position.coords.longitude;

    window.open(`https://www.google.com/maps?q=${mylatitude},${mylongitude}`);

  });
  
}