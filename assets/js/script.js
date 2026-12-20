// $(document).ready(function(){

    // $("#try").hover(function(){
    // $(this).hide();

    // });

// $("#try").dblclick(function(){
//     $(this).hide();

//     // alert("rrrr");
// }); 

// }
// $("#try").mouseout(function(){
//     $(this).hide();

//     // alert("rrrr");
// });    

// $("#try").keypress(function(){
//     $(this).hide();

//     // alert("rrrr");
// });    





//  document.getElementById("try").onclick=func tion(){
//     alert("clicked");
// }
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const navbarHeight = document.querySelector('nav')?.offsetHeight || 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});
