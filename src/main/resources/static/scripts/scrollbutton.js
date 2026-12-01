/**
 * 
 */		
window.onscroll = function() {scrollFunction()};
	
function scrollFunction(){
	
	try{
		var topbtn = document.getElementById('go_to_top_button');	
		var topbtn2 = document.getElementById('go_to_top_button_upper');	
				
		if(document.body.scrollTop > 150 || document.documentElement.scrollTop > 150){
			if(topbtn !== null) topbtn.style.display = "flex";
			if(topbtn2 !== null & topbtn2.style.display === "none") topbtn2.style.display = "flex";
		}
		else{
			if(topbtn !== null) topbtn.style.display = "none";
			if(topbtn2 !== null) topbtn2.style.display = "none";
		}
	}
	catch{
		//do nothing
		//console.log("top btn is null");
	}
}
			
function goToTop() {
  
  document.body.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
}