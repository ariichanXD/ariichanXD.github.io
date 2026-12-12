function getUpgTemp(){
    return {
        1: {
            desc: `Generate Points at the rate of 1/sec`,
            req: E(0),
            reqDesc: `0 Points`,
            cur(){return player.points},
        },
        2: {
            desc: `x2 Points`,
            req: E(10),
            reqDesc: `${F(E(10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        3: {
            desc: `x2.5 Points`,
            req: E(15),
            reqDesc: `${F(E(15))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        4: {
            desc: `x2.3 Points`,
            req: E(50),
            reqDesc: `${F(E(50))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        5: {
            desc: `x2.4 Points`,
            req: E(120),
            reqDesc: `${F(E(120))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        6: {
            desc: `x2.8 Points`,
            req: E(300),
            reqDesc: `${F(E(300))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        7: {
            desc: `x2.1 Points`,
            req: E(560),
            reqDesc: `${F(E(560))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        8: {
            desc: `x3 Points`,
            req: E(1250),
            reqDesc: `${F(E(1250))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        9: {
            desc: `x2.9 Points`,
            req: E(3500),
            reqDesc: `${F(E(3500))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        10: {
            effect(){return player.points.add(1).pow(0.15)},
            desc: `Points get boosted based on Points (x{E})`,
            req: E(2e4),
            reqDesc: `${F(E(2e4))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        11: {
            desc: `x2 Points`,
            req: E(1e5),
            reqDesc: `${F(E(1e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        12: {
            effect(){
                let powVal = E(1.1)
                if (hasUpgrade(31)) powVal = powVal.add(0.1)
                return powVal.pow(player.upgradeCount)
            },
            desc: `Points get boosted based on current upgrade count (x{E})`,
            req: E(2e5),
            reqDesc: `${F(E(2e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        13: {
            desc: `x3 Points`,
            req: E(5e5),
            reqDesc: `${F(E(5e5))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        14: {
            desc: `x2.3 Points`,
            req: E(2e6),
            reqDesc: `${F(E(2e6))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        15: {
            desc: `x2 Points`,
            req: E(5e6),
            reqDesc: `${F(E(5e6))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        16: {
            desc: `x2 Points`,
            req: E(1e7),
            reqDesc: `${F(E(1e7))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        17: {
            desc: `x3.1 Points`,
            req: E(4e7),
            reqDesc: `${F(E(4e7))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        18: {
            desc: `x3.5 Points`,
            req: E(2e8),
            reqDesc: `${F(E(2e8))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        19: {
            desc: `x3.4 Points`,
            req: E(1e9),
            reqDesc: `${F(E(1e9))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        20: {
            desc: `x5 Points`,
            req: E(1e10),
            reqDesc: `${F(E(1e10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        21: {
            desc: `x2.5 Points`,
            req: E(2.5e10),
            reqDesc: `${F(E(2.5e10))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        22: {
            desc: `x3.5 Points`,
            req: E(1e11),
            reqDesc: `${F(E(1e11))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        23: {
            desc: `x4.5 Points`,
            req: E(5e11),
            reqDesc: `${F(E(5e11))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        24: {
            desc: `x4 Points`,
            req: E(3e12),
            reqDesc: `${F(E(3e12))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        25: {
            desc: `Unlock Levels. x3 Points`,
            req: E(5e12),
            reqDesc: `${F(E(5e12))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        26: {
            desc: `x3 Points`,
            req: E(1.5e14),
            reqDesc: `${F(E(1.5e14))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        27: {
            desc: `x2 Points`,
            req: E(5e14),
            reqDesc: `${F(E(5e14))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        28: {
            desc: `x2 Points and XP`,
            req: E(2e15),
            reqDesc: `${F(E(2e15))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        29: {
            desc: `x3 Points and XP`,
            req: E(1e16),
            reqDesc: `${F(E(1e16))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        30: {
            effect(){
                let powVal = E(0.07)
                if (hasUpgrade(42)) powVal = powVal.add(0.02)
                return player.points.add(1).pow(powVal)
            },
            desc: `Points get boosted based on Points (x{E}). x3 XP`,
            req: E(1e17),
            reqDesc: `${F(E(1e17))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        31: {
            desc: `12th Upgrade is improved. x2.5 XP`,
            req: E(5e18),
            reqDesc: `${F(E(5e18))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        32: {
            desc: `x5 Points`,
            req: E(3e20),
            reqDesc: `${F(E(3e20))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        33: {
            desc: `x4.4 Points`,
            req: E(5e21),
            reqDesc: `${F(E(5e21))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        34: {
            desc: `x4.4 XP`,
            req: E(2e22),
            reqDesc: `${F(E(2e22))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        35: {
            desc: `x6 XP`,
            req: E(1e23),
            reqDesc: `${F(E(1e23))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        36: {
            desc: `x4.3 Points and XP`,
            req: E(3e23),
            reqDesc: `${F(E(3e23))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        37: {
            effect(){return LEVELS.level.add(1)},
            desc: `XP get boosted based on Levels (x{E})`,
            req: E(4e24),
            reqDesc: `${F(E(4e24))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        38: {
            effect(){
                let form = player.lvlXp.add(1).log10().add(1)
                if (hasUpgrade(51)) form = form.pow(2)
                return form
            },
            desc: `Points get boosted based on XP (x{E})`,
            req: E(4e26),
            reqDesc: `${F(E(4e26))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        39: {
            desc: `x4.8 Points`,
            req: E(5e27),
            reqDesc: `${F(E(5e27))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        40: {
            desc: `x7 Points and XP`,
            req: E(5e28),
            reqDesc: `${F(E(5e28))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        41: {
            desc: `+7 Point and XP bases`,
            req: E(1e30),
            reqDesc: `${F(E(1e30))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        42: {
            desc: `30th Upgrade is improved`,
            req: E(8e31),
            reqDesc: `${F(E(8e31))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        43: {
            desc: `x5 Points and XP`,
            req: E(1e33),
            reqDesc: `${F(E(1e33))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        44: {
            desc: `x15 Points`,
            req: E(1e35),
            reqDesc: `${F(E(1e35))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        45: {
            desc: `x15 XP`,
            req: E(1e37),
            reqDesc: `${F(E(1e37))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        46: {
            effect(){
                let form = LEVELS.level.add(1).pow(0.7)
                if (hasUpgrade(52)) form = form.pow(2)
                return form
            },
            desc: `XP get boosted based on Levels again (x{E})`,
            req: E(1e38),
            reqDesc: `${F(E(1e38))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        47: {
            desc: `x14 XP`,
            req: E(1e39),
            reqDesc: `${F(E(1e39))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        48: {
            desc: `x16 Points`,
            req: E(1e40),
            reqDesc: `${F(E(1e40))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        49: {
            effect(){return player.points.add(1).log10().add(1)},
            desc: `XP get boosted based on Points (x{E})`,
            req: E(1e42),
            reqDesc: `${F(E(1e42))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        50: {
            desc: `x50 XP. Improve Level's effect`,
            req: E(2e43),
            reqDesc: `${F(E(2e43))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        51: {
            desc: `Square 38th Upgrade effect`,
            req: E(3.4e46),
            reqDesc: `${F(E(3.4e46))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        52: {
            desc: `Square 46th Upgrade effect`,
            req: E(1e49),
            reqDesc: `${F(E(1e49))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        53: {
            desc: `Unlock Super-Points`,
            req: E(1e50),
            reqDesc: `${F(E(1e50))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        54: {
            desc: `x10 Points`,
            req: E(1e60),
            reqDesc: `${F(E(1e60))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        55: {
            desc: `x100 XP and Points`,
            req: E(1e62),
            reqDesc: `${F(E(1e62))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        56: {
            desc: `x1.1 Super-Points`,
            req: E(1e66),
            reqDesc: `${F(E(1e66))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        57: {
            effect(){return SUPOINTS.amount.add(1)},
            desc: `XP get boosted based on Super-Points (x{E})`,
            req: E(1e68),
            reqDesc: `${F(E(1e68))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        58: {
            desc: `x1.1 Super-Points`,
            req: E(1e69),
            reqDesc: `${F(E(1e69))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        59: {
            desc: `x1.1 Super-Points`,
            req: E(1e72),
            reqDesc: `${F(E(1e72))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
        60: {
            desc: `x75 Points`,
            req: E(1e74),
            reqDesc: `${F(E(1e74))} Points`,
            cur(){return player.points},
            subF(){player.points = player.points.sub(this.req)}
        },
    }
}

let amtLogs = 0

function getUpgradeInfo(id=player.upgradeCount) {
    return UPGS.upgrades[id+1]
}

function updateUpgraderUI(){
    let info = getUpgradeInfo()
    if (info != null) {
        document.getElementById("upgrader").innerHTML = `[#${player.upgradeCount+1}] ${info.desc.replace(/\s*\([^)]*\)/g, "")} - ${info.reqDesc}`
    } else {
        document.getElementById("upgrader").innerHTML = `Maxed Upgrades`
    }

    if (amtLogs >= 1) {
        for (i=amtLogs;i>0;i--) {
            document.getElementById("log-"+i).remove()
        }
    }
    for (i=player.upgradeCount;i>0;i--) {
        let newlog = document.createElement("p")
        let upg = getUpgradeInfo(i-1)
        newlog.id = "log-"+i
        newlog.innerHTML = `[#${i}] ${upg.desc} - ${upg.reqDesc}`
        document.getElementById("upgradeLog").appendChild(newlog);
        if (i >= amtLogs) {
            amtLogs = i
        }
    }
}

function attemptToUpgrade() {
    let info = getUpgradeInfo()
    if (info != null && info.cur().gte(info.req)) {
        player.upgradeCount++
        updateUpgraderUI()
        if (info.subF != null) info.subF()
    }
}

function hasUpgrade(id) {
    return player.upgradeCount>=id
}

function getUpgradeEffect(id) {
    return UPGS.upgrades[id].effect()
}

const UPGS = {
    upgrades: getUpgTemp(),
}