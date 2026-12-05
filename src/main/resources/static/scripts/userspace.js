const PUBLISHED = "Objavljen";
const PUBLISHED_SLOT = 1;
const TEXT_SLOT = 0;
const SUBJECT_SLOT = 3;

const commentEditorDiv = document.getElementById("comment_edit_div");

function modifyComment(button){
	
	const commentId = button.dataset.commentId;
	const commentText = button.dataset.commentText;
	const commentSubject = button.dataset.commentSubject;
	const commentIsPublished = button.dataset.commentPublished;
	
	const commentIdHolder = document.getElementById("comment_id_holder");
	const commentTextHolder = document.getElementById("commentContent");
	const commentSubjectHolder = document.getElementById("comment_subject_content");
	const commentPublishedHolder = document.getElementById("comment_published_content");
	
	commentIdHolder.value = commentId;
	window.quill.root.innerHTML = commentText;
	commentSubjectHolder.value = commentSubject;
	commentPublishedHolder.checked = commentIsPublished === "true" ? true : false;
	
	commentEditorDiv.style.display = "flex";
	//commentEditorDiv.style.width = "500px";
	commentEditorDiv.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
	});
	
	
	
}

function modifyThisComment(modifyButton){
	
	const selectedCommentId = modifyButton.dataset.commentId;
	
	const commentSubjectElement = document.getElementById("subject_" + selectedCommentId);
	const commentPublishedElement = document.getElementById("published_" + selectedCommentId);
	const commentTextElement = document.getElementById("text_" + selectedCommentId);
	
	
	const commentEditingSubjectElement = document.getElementById("comment_subject_content");
	commentEditingSubjectElement.value = commentSubjectElement.textContent;
	const commentEditingIdHolder = document.getElementById("comment_id_holder");
	commentEditingIdHolder.value = selectedCommentId;

	const commentEditingPublishedElement = document.getElementById("comment_published_content");
	commentEditingPublishedElement.checked = commentPublishedElement.dataset.isPublished === "true" ? true : false;
	
	window.quill.root.innerHTML = commentTextElement.innerHTML;
	
	const commentEditingDiv = document.getElementById("commentEditingDiv");
	commentEditingDiv.style.display = "block";
	commentEditingDiv.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
	
}

function deleteComment(deleteCommentButton){
	
	const commentEditingIdHolder = document.getElementById("comment_id_holder");
	const deleteUserForm = document.getElementById("commentDeleteForm_" + deleteCommentButton.id);
	
	var prompt = window.confirm("Jeste li sigurni da želite izbrisati komentar?");
	
	commentEditingIdHolder.value = deleteCommentButton
		
		if(prompt){
			
			deleteUserForm.submit();
		}
		else{
			console.log("cancelled comment deletion...");
			deleteUserForm.addEventListener("submit", function(event) {
 			 // Stop the form from submitting
 			 event.preventDefault();
			});
		}
	
}

function submitEditedComment(){
	var formEdit = document.getElementById("formEdit");	
	var prompt = window.confirm("Jeste li sigurni da želite izmijeniti komentar?");
	
	
		if(prompt){
			var content = document.querySelector('#commentContent');
			content.value = quill.root.innerHTML;
			formEdit.submit();
		}
		else{
			console.log("user cancelled delete submit...");
		}
}

function cancelEditingComment(){
	
	event.preventDefault();
	const editingElement = document.getElementById("comment_edit_div");
	editingElement.style.display = "none";
}


function commentMakePrivateOrPublic(publishedBoolean){
	
	var publishedCheckbox = document.getElementById('publishedCheckbox');
	publishedCheckbox.disabled = false;
		
	if(publishedBoolean === PUBLISHED){
		publishedCheckbox.checked = true;
	}
	else{
		publishedCheckbox.checked = false;
	}
}

function toggleAccordionViaHeader(element){

	const accordionElement = document.getElementById(element.dataset.targetId);
	const toggle = accordionElement.classList.toggle("is-open");
	
	if(toggle){
	  const scrollToTop = () =>
	    element.scrollIntoView({ behavior: "smooth", block: "start" });

	  accordionElement.addEventListener("transitionend", scrollToTop, { once: true });
	}
	else{
		commentEditorDiv.style.display = "none";
	}
}

function closeAllOpenAccordionElements(){
	const allOpenAccordionElements = document.querySelectorAll('.user-comments-comment-row.is-open');
	
	allOpenAccordionElements.forEach(accordion => {
		accordion.classList.remove('is-open');
	});
	commentEditorDiv.style.display = "none";
}

function userChangePassword(){
	
	const userOldPasswordElement = document.getElementById("user_homepage_old_password_input");
	const userNewPasswordElement = document.getElementById("user_homepage_new1_password_input");
	const userNewPasswordRepElement = document.getElementById("user_homepage_new2_password_input");
	const passwordChangeErrorInfoElement = document.getElementById("password_change_error_info_row");
	
	const oldPassword = userOldPasswordElement.value;
	const newPassword = userNewPasswordElement.value;
	const newPasswordR = userNewPasswordRepElement.value;
	
	passwordChangeErrorInfoElement.innerHTML = "";
	
	if(oldPassword === ""){
		event.preventDefault();
		passwordChangeErrorInfoElement.classList.add("is-open");
		
		const errorMsgA = document.createElement("a");
		errorMsgA.text = "Potrebno je upisati staru lozinku...";
		passwordChangeErrorInfoElement.append(errorMsgA);
		return;
	}
	
	if(newPassword === "" || newPasswordR === ""){
		event.preventDefault();
		passwordChangeErrorInfoElement.classList.add("is-open");
		
		const errorMsgA = document.createElement("a");
		errorMsgA.text = "Potrebno je unijeti novu lozinku...\n";
		passwordChangeErrorInfoElement.append(errorMsgA);
		return;
				
	}
	
	if(newPassword !== newPasswordR){
		event.preventDefault();
		passwordChangeErrorInfoElement.classList.add("is-open");
		
		const errorMsgA = document.createElement("a");
		passwordChangeErrorInfoElement.innerHTML += "Nova lozinka se ne podudara...\n";
		passwordChangeErrorInfoElement.append(errorMsgA);
	}
	
	if (newPassword.length < 6){
		event.preventDefault();
		passwordChangeErrorInfoElement.classList.add("is-open");
		errorMsgA.text = "Unesite lozinku sa minimalno 6 znakova...\n";
		passwordChangeErrorInfoElement.append(errorMsgA);
	}
	
}




