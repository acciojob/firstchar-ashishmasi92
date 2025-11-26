function firstChar(text) {
  let x  = text.split("")
	if(x[0]==" "){
		return ""
	}
	return x[0]
}

// Do not change the code below
//Uncomment the following line to show the prompt popup
//const text = prompt("Enter text:");
alert(firstChar(text));
