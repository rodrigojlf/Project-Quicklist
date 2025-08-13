const textInput = document.getElementById("text-input")
const form = document.querySelector("form")
let shoppingList = document.querySelector("ul")
const warning = document.getElementById("warning-item-removed")
const closeWarning = document.getElementById("close-warning")

form.onsubmit = (event) => {
  event.preventDefault()

  if (textInput.value.trim() != "") {
    
    const newLi = document.createElement("li")
    const divContent = document.createElement("div")

    const checkboxContainer = document.createElement("div")
    checkboxContainer.className = 'checkbox-container'

    const fakeDivBox = document.createElement("div")
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"

    checkboxContainer.appendChild(fakeDivBox)
    checkboxContainer.appendChild(checkbox)

    const spanText = document.createElement("span")
    spanText.textContent = textInput.value

    divContent.appendChild(checkboxContainer)
    divContent.appendChild(spanText)

    const botaoRemover = document.createElement("button")
    botaoRemover.className = "remove-item-btn"

    const iconeLixeira = document.createElement("img")
    iconeLixeira.src = "assets/icons/trash.svg"
    iconeLixeira.alt = "Remover item"

    botaoRemover.appendChild(iconeLixeira)
    botaoRemover.addEventListener("click", (event) => {
      event.preventDefault()
      shoppingList.removeChild(newLi)
      warning.className = "show-warning"
      warning.classList.remove("hide-warning")
    })

    newLi.appendChild(divContent)
    newLi.appendChild(botaoRemover)
    
    shoppingList.appendChild(newLi)
    textInput.value = ""

  } else {
    alert("Por favor digite um valor.")
  }
}

closeWarning.addEventListener("click", () => {
  warning.classList.remove("show-warning")
  warning.className = "hide-warning"
})