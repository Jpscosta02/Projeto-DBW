console.log("conected --> socketMain.js");
import { submitUserInputToServer, receiveFromServer } from "./socketHandler.js";
import { form } from "./ui.js";

console.log("conected");
form[0].addEventListener("submit", function (event) {
event.preventDefault();
submitUserInputToServer();
});
receiveFromServer();