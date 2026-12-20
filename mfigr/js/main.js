let loopRun = true
let lastU = Date.now()
var diff = 0

function mainLoop() {
    if (!loopRun) return
    diff = (Date.now() - lastU)/1000

    player.timePlayed += diff
    
    PTS.update()
    LEVELS.update()
    SUPOINTS.update()
    SULEVELS.update()
    UpdateUI()

    lastU = Date.now()
}

load()
updateUpgraderUI()
updateHUpgraderUI()
setInterval(mainLoop, 33)
setInterval(save, 5000)