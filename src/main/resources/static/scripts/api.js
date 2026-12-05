
function fetchCommentedBooks(){
	
	const selectOnlyCommentedBooksElement = document.getElementById('filter_only_commented');
	const booleanParameter = selectOnlyCommentedBooksElement.checked ? true : false;
	
	const bookListHolderElement = document.getElementById("book_scroll_menu_div");
	const chapterListHolderElement = document.getElementById("book_chapter_holder");
	
	if(booleanParameter){
		
		try{
			fetch("/public/fetchCommentedBooks")
			.then(response => response.json())
			.then(data => {
				
				bookListHolderElement.innerHTML = "";
				chapterListHolderElement.innerHTML = "";
				
				data.forEach(book => {
					const bookDiv = document.createElement("div");
					bookDiv.textContent = book.name;
					bookDiv.dataset.bookId = book.id;
					bookDiv.classList.add("book-holder-box");
					bookDiv.addEventListener("click", () => fetchSelectedBookChapters(bookDiv));
					bookListHolderElement.appendChild(bookDiv);
				});
			});
		}
		catch{}
	}
	else{
		try{
			fetch("/public/fetchAllBooks")
			.then(response => response.json())
			.then(data => {
				
				bookListHolderElement.innerHTML = "";
				chapterListHolderElement.innerHTML = "";

				data.forEach(book => {
					const bookDiv = document.createElement("div");
					bookDiv.textContent = book.name;
					bookDiv.dataset.bookId = book.id;
					bookDiv.classList.add("book-holder-box");
					bookDiv.addEventListener("click", () => fetchSelectedBookChapters(bookDiv));
					bookListHolderElement.appendChild(bookDiv);
				});
				
			});
		}
		catch{}
	}
		
}

function fetchSelectedBookChapters(e){
	
	const chapterHolder = document.getElementById("book_chapter_holder");
	const bookId = e.dataset.bookId;
	const title = document.getElementById("book_and_chapter_title");
	
	const selectOnlyCommentedBooksElement = document.getElementById('filter_only_commented');
	const booleanParameter = selectOnlyCommentedBooksElement.checked ? true : false;

	try{
		
		fetch('public/fetchChapters?bookId='+bookId+'&filterCommented='+booleanParameter)
		.then(response => response.json())
		.then(data => {
			
			chapterHolder.innerHTML = "";
			
			title.innerHTML = e.innerHTML;
			title.dataset.bookId = bookId;
			
			data.forEach(chapter => {
				const chapterbox = document.createElement("div");
				chapterbox.innerHTML = chapter.number;
				chapterbox.classList.add("chapter-holder-box");
				chapterbox.dataset.chapterId = chapter.id;
				chapterbox.dataset.bookName = e.innerHTML;
				chapterbox.addEventListener("click", () => {fetchSelectedChapterVerses(chapterbox)});
				chapterHolder.append(chapterbox);
			});
			
			
		});
		
	}
	catch{
		console.log("fetch failed");
	}		
}

function fetchSelectedChapterVerses(e){
	
	const chapterId = e.dataset.chapterId;
	const title = document.getElementById("book_and_chapter_title");
	
	const indexWelcomeDisplay = document.getElementById("index_welcome_display");
	const bibleTextArea = document.getElementById("bible_text");
	
	const commentaryContainer = document.getElementById("commentary-container");
	const commentarySeparatorLine = document.getElementById("commentary_separator_line");

	fetch("/public/fetchChapterVerses?chapterId="+chapterId)
	.then( response => response.json())
	.then( data => {
		

		title.innerHTML = e.dataset.bookName + "    " + e.innerHTML;
		title.dataset.chapterId = chapterId;
		
		indexWelcomeDisplay.style.display = "none";
		bibleTextArea.style.display = "block";
		
		const readingArea = document.getElementById("bible_text");
		readingArea.innerHTML = "";
		
		data.forEach(verse => {
			
			const verseWrapper = document.createElement("div");						
			const verseParagraph = document.createElement("p");
			verseParagraph.innerHTML = verse.number + ". " + verse.text;			
			verseWrapper.append(verseParagraph);			
			readingArea.append(verseWrapper);
		});
		
	});
	
	fetch("/public/fetchPublicComments?chapterId=" +chapterId)
	.then( response => response.json())
	.then( data => {
		
		if(data.length === 0){
			commentarySeparatorLine.style.display = "none";
			commentaryContainer.textContent ="Trenutno nema komentara na ovo poglavlje...";
			return;
		}
		
		commentaryContainer.innerHTML = "";
		commentarySeparatorLine.style.display = "block";
		
		data.forEach(comment => {
			
			const commentWrapper = document.createElement("div");
			commentWrapper.classList.add("commentary-wrapper");
			const commentTitleBar = document.createElement("div");
			commentTitleBar.classList.add("commentary-title-bar");
			commentTitleBar.dataset.targetId = comment.id;
			commentTitleBar.addEventListener('click', function(event) {toggleAccordion(this)});
			const commentBody = document.createElement("div");
			commentBody.classList.add("commentary-text-body");
			commentBody.id = comment.id;
			
				const titleBarDate = document.createElement("div");
				titleBarDate.innerHTML = comment.dateOfCreation;
				const titleBarAuthor = document.createElement("div");
				titleBarAuthor.innerHTML = comment.author;
				const titleBarSubject = document.createElement("h3");
				titleBarSubject.innerHTML = comment.subject;
			
			commentTitleBar.append(titleBarDate, titleBarAuthor, titleBarSubject);
			commentBody.innerHTML = comment.text;
			
			commentWrapper.append(commentTitleBar);
			commentWrapper.append(commentBody);
			
			commentaryContainer.append(commentWrapper);
			
		});
		
	});
		
}

let databaseQueryTimeout;

function searchVersesThatMatch(element){
	
	const searchString = element.value;
	if(searchString.length < 3){
		clearTimeout(databaseQueryTimeout);
		return;
	}
	
	clearTimeout(databaseQueryTimeout);
	
	const readingArea = document.getElementById("bible_text");
	const optionsTitle = document.getElementById("book_and_chapter_title");
	const chapterHolder = document.getElementById("book_chapter_holder");
		
	databaseQueryTimeout = setTimeout( () => {
		
		fetch("/public/fetchSearchVerses?match=" +searchString)
		.then( response => response.json())
		.then( data => {
			
			readingArea.innerHTML = "";
			optionsTitle.innerHTML = "";
			chapterHolder.innerHTML = "";
			
			if(data.length === 0){
				const stringNotFoundTitleWrapper = document.createElement("div");
				const stringNotFoundTitle = document.createElement("h1");
				stringNotFoundTitle.innerHTML = 'Nije pronađena "' + searchString + '"';
				stringNotFoundTitleWrapper.append(stringNotFoundTitle);
				readingArea.append(stringNotFoundTitleWrapper);
			}
			
			data.forEach(DTO => {
				
				const verseText = DTO.verseText;
				
				const startIndex = verseText.toLowerCase().indexOf(searchString.toLowerCase());
				if(startIndex !== -1){
					const endIndex = startIndex + searchString.length;

					const textBefore = verseText.slice(0 , startIndex);
					const foundMatch = verseText.slice(startIndex, endIndex);
					const textAfter = verseText.slice(endIndex);

					const markingSpan = document.createElement("span");
					markingSpan.classList.add("highlight");
					markingSpan.textContent = foundMatch;

					const verseWrapper = document.createElement("div");
					const verseTitle = document.createElement("h3");						
					const verseParagraph = document.createElement("p");

					verseTitle.innerHTML = DTO.bookName + " " + DTO.chapterNumber + ":" + DTO.verseNumber;
					verseParagraph.replaceChildren(textBefore, markingSpan, textAfter);

					verseWrapper.append(verseTitle);			
					verseWrapper.append(verseParagraph);			
					readingArea.append(verseWrapper);
				}
				
			});
			
		});
		
	}, 1500);
	
}

