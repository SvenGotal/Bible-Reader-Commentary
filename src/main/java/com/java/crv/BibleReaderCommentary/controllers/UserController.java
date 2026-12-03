package com.java.crv.BibleReaderCommentary.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.java.crv.BibleReaderCommentary.configuration.UserDetailsBRC;
import com.java.crv.BibleReaderCommentary.domain.User;
import com.java.crv.BibleReaderCommentary.services.CommentaryService;
import com.java.crv.BibleReaderCommentary.services.UserService;

import jakarta.annotation.Resource;
import jakarta.transaction.Transactional;

@Controller
public class UserController {
	
	private UserService userService;
	private CommentaryService commentaryService;
	
	public UserController(UserService userService, CommentaryService commentaryService) {
		this.userService = userService;
		this.commentaryService = commentaryService;
	}

	@PostMapping("public/createProfile")
	public String submitForm(@ModelAttribute("user") @Validated User newUser, BindingResult bindingResult, Model model) {
		
		if (bindingResult.hasErrors()) {		
			model.addAttribute("ErrorMsg", "binding error");
			return "errors/errorView";
		}					
		userService.saveUser(newUser.getUsername(), newUser.getPassword(), newUser.getEmail(), newUser.getRole());
			
		return "redirect:/";
	}
	
	@GetMapping("private/compileCommentary")
	public ResponseEntity<Resource> compileCommentary(){
		//TODO: stub for downloading private comments by user
		return null;
	}
	
	@Transactional
	@PostMapping("/admin/deleteUserFromDatabase")
	public String deleteUserFromDatabase (@RequestParam Long userId){	
		commentaryService.deleteAllCommentaryByUserId(userId);
		userService.deleteById(userId);
		
		return "redirect:/admin/usercontrol";
	}
	
	@Transactional
	@PostMapping("/admin/changeUserPassword")
	public String adminChangeUserPassword(@RequestParam Long userId, @RequestParam String newPassword) {
		
		
		userService.updatePasswordByUserID(userId, newPassword);
		return "redirect:/admin/usercontrol";
	}
	
	@Transactional
	@PostMapping("/private/myHomepage/changePassword")
	public String privateChangeUserPassword(
			@AuthenticationPrincipal UserDetailsBRC user, 
			@Validated @ModelAttribute("userNewPassword") String userNewPassword,
			BindingResult bindResult,
			Model model
			
	){
		
		if(bindResult.hasErrors()) {
			model.addAttribute("ErrorMsg", "Password input error...");
			return "redirect:/errorView";
		}
		
		
		userService.updatePasswordByUserID(user.getId(), userNewPassword);
		model.addAttribute("SuccMsg", "Lozinka je uspješno promijenjena...");
		return "redirect:/private/myHomepage";
	}
	
	
}





