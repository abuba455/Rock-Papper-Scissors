//create function named getComputerChoice
getComputerChoice = () => {
    let randomChoice = Math.floor(Math.random() * 3)
    console.log(randomChoice)

    //conditionally return using if
    if(randomChoice === 1){
        console.log('rock')
    } else if (randomChoice === 2){
        console.log('paper')
    } else {
        console.log('scissors')
    }
}

getComputerChoice()

//getHumanChoice
