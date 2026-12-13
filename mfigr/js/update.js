function UpdateUI() {
    document.getElementById("pointAmount").innerHTML = `${F(player.points)} Points (+${F(PTS.gain())}/sec)`
    
    document.getElementById("levelAmount").innerHTML = `${F(LEVELS.level)} Levels [${F(player.lvlXp)} / ${F(LEVELS.nextLvlReq())} XP] <sub>+${F(LEVELS.xpGain())} XP/sec</sub> -> x${F(LEVELS.lvlEf())} Points`
    document.getElementById("levelAmount").style.display = hasUpgrade(25) ? "block" : "none"
    
    document.getElementById("supPointsAmount").innerHTML = `${F(SUPOINTS.amount)} Super-Points -> x${F(SUPOINTS.ef())} Points`
    document.getElementById("supPointsAmount").style.display = hasUpgrade(53) ? "block" : "none"

    document.getElementById("supLevelsAmount").innerHTML = `${F(SULEVELS.amount)} Super-Levels [${F(player.lvlXp)} / ${F(SULEVELS.nextLvlReq())} XP] -> x${F(SULEVELS.ef())} Points and XP`
    document.getElementById("supLevelsAmount").style.display = hasUpgrade(100) ? "block" : "none"

    for (i=player.upgradeCount;i>0;i--) {
        let upg = getUpgradeInfo(i-1)
        if (upg.effect != null) {
            document.getElementById("log-"+i).innerHTML = `[#${i}] ${upg.desc.replace("{E}", F(upg.effect()))} - ${upg.reqDesc}`
        }
    }

    document.getElementById("timePlayed").innerHTML = `Time Played: ${FT(player.timePlayed)}`
}