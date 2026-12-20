function UpdateUI() {
    document.getElementById("pointAmount").innerHTML = `${F(player.points)} Points (+${F(PTS.gain())}/sec)`
    document.getElementById("hyperAmount").innerHTML = `${F(player.hyper.points)} Hyper-Points`
    
    document.getElementById("levelAmount").innerHTML = `${F(LEVELS.level)} Levels [${F(player.lvlXp)} / ${F(LEVELS.nextLvlReq())} XP] <sub>+${F(LEVELS.xpGain())} XP/sec</sub> -> x${F(LEVELS.lvlEf())} Points`
    document.getElementById("levelAmount").style.display = hasUpgrade(25) ? "block" : "none"
    
    document.getElementById("supPointsAmount").innerHTML = `${F(SUPOINTS.amount)} Super-Points -> x${F(SUPOINTS.ef())} Points`
    document.getElementById("supPointsAmount").style.display = hasUpgrade(53) ? "block" : "none"

    document.getElementById("supLevelsAmount").innerHTML = !hasUpgrade(182) ? `${F(SULEVELS.amount)} Super-Levels [${F(player.lvlXp)} / ${F(SULEVELS.nextLvlReq())} XP] -> x${F(SULEVELS.ef())} Points and XP` : `${F(SULEVELS.amount)} Super-Levels [${F(player.lvlXp)} / ${F(SULEVELS.nextLvlReq())} XP] -> x${F(SULEVELS.ef())} Points`
    document.getElementById("supLevelsAmount").style.display = hasUpgrade(100) ? "block" : "none"

    for (i=player.upgradeCount;i>0;i--) {
        let upg = getUpgradeInfo(i-1)
        if (upg.effect != null) {
            document.getElementById("log-"+i).innerHTML = `[#${i}] ${upg.desc.replace("{E}", F(upg.effect()))} - ${upg.reqDesc}`
        }
    }
    for (i=player.hyper.upgrades;i>0;i--) {
        let upg = getHUpgradeInfo(i-1)
        if (upg.effect != null) {
            document.getElementById("hlog-"+i).innerHTML = `[#H-${i}] ${upg.desc.replace("{E}", F(upg.effect()))} - ${upg.reqDesc}`
        }
    }

    if (hasUpgrade(175)) {
        if (!player.hyper.unlocked) {
            player.hyper.unlocked = true
        }
    }
    document.getElementById("hyperResetReq").innerHTML = player.points.gte('e6e7') && hasUpgrade(175) ? `Reset to get +${F(HYPER.gain())} Hyper-Points` : "You need e60,000,000 Points and Upgrade #175 bought to reset"
    document.getElementById("totalHyper").innerHTML = `You have ${F(player.hyper.total)} total Hyper-Points -> x${F(HYPER.totalPtsEf())} Points`
    document.getElementById("hyperTabB").style.display = player.hyper.unlocked ? "inline-block" : "none"
    document.getElementById("hupgrader").style.display = player.hyper.prestiged ? "inline-block" : "none"
    document.getElementById("hyperAmount").style.display = player.hyper.prestiged ? "inline-block" : "none"

    document.getElementById("timePlayed").innerHTML = `Time Played: ${FT(player.timePlayed)}`
}

function switchTab(curTab) {
    let tabEl = document.getElementsByClassName("tab")
    for (const tab of tabEl) {
        if (tab.id !== curTab) {
            tab.style.display = "none"
        } else {
            tab.style.display = "block"
        }
    }
}