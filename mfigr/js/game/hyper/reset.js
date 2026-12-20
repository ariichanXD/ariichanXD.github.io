function hyperReset(){
    if (player.points.lt("e6e7") || player.upgradeCount < 175 || !player.hyper.unlocked) return
    let al = confirm("Are you sure you want to do Hyper reset?")
    if (al) {
        player.hyper.prestiged = true
        player.hyper.points = player.hyper.points.add(HYPER.gain())
        player.hyper.total = player.hyper.total.add(HYPER.gain())
        forceHyperReset()
        clearUpgLogs()
        updateUpgraderUI()
        console.log("Hyper Reset")
    }
}

function forceHyperReset(){
    let keepUpgCount = 0

    if (hasHyperUpgrade(17)) keepUpgCount += 100

    player.upgradeCount = keepUpgCount
    player.points = E(0)
    player.lvlXp = E(1)
}