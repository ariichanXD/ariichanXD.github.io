function getHyperUpgTemp(){
    return {
        1: {
            desc: `x10 XP`,
            req: E(1),
            reqDesc: `1 Hyper-Point`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        2: {
            desc: `x1,000 XP`,
            req: E(1),
            reqDesc: `1 Hyper-Point`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        3: {
            desc: `x10,000 XP`,
            req: E(1),
            reqDesc: `1 Hyper-Point`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        4: {
            desc: `x1,000 Points`,
            req: E(1),
            reqDesc: `1 Hyper-Point`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        5: {
            desc: `^1.01 Points`,
            req: E(1),
            reqDesc: `1 Hyper-Point`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        6: {
            desc: `^1.01 XP`,
            req: E(1.05),
            reqDesc: `1.05 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        7: {
            desc: `^1.03 Points`,
            req: E(1.06),
            reqDesc: `1.06 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        8: {
            desc: `x1.2 Super-Points`,
            req: E(1.23),
            reqDesc: `1.23 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        9: {
            desc: `x1.3 Super-Points`,
            req: E(1.75),
            reqDesc: `1.75 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        10: {
            desc: `x1.4 Super-Points`,
            req: E(2.15),
            reqDesc: `2.15 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        11: {
            desc: `^1.04 XP`,
            req: E(2.5),
            reqDesc: `2.5 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        12: {
            desc: `^1.2 XP`,
            req: E(2.8),
            reqDesc: `2.8 Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        13: {
            desc: `^1.1 XP`,
            req: E(7.3),
            reqDesc: `${F(E(7.3))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        14: {
            desc: `^1.2 XP`,
            req: E(11),
            reqDesc: `${F(E(11))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        15: {
            desc: `^1.06 Points`,
            req: E(18),
            reqDesc: `${F(E(18))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        16: {
            desc: `Improve Level's effect`,
            req: E(70),
            reqDesc: `${F(E(70))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        17: {
            desc: `x2 Hyper-Points. Keep 100 Upgrades on reset`,
            req: E(350),
            reqDesc: `${F(E(350))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        18: {
            desc: `x3 Hyper-Points. ^1.01 Points`,
            req: E(1.5e3),
            reqDesc: `${F(E(1.5e3))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        19: {
            desc: `x3 Hyper-Points. ^1.1 XP`,
            req: E(5e5),
            reqDesc: `${F(E(5e5))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        20: {
            desc: `x3 Hyper-Points and Super-Points`,
            req: E(1.5e7),
            reqDesc: `${F(E(1.5e7))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        21: {
            desc: `Remove one of softcaps from 37th Upgrade`,
            req: E(5e9),
            reqDesc: `${F(E(5e9))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        22: {
            desc: `x5 Super-Points`,
            req: E(1e27),
            reqDesc: `${F(E(1e27))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
        23: {
            desc: `Remove hardcap for 137th Upgrade`,
            req: E(1e37),
            reqDesc: `${F(E(1e37))} Hyper-Points`,
            cur(){return player.hyper.points},
            subF(){player.hyper.points = player.hyper.points.sub(this.req)}
        },
    }
}

var hamtLogs = 0

function getHUpgradeInfo(id=player.hyper.upgrades) {
    return HYPERUPGS.upgrades[id+1]
}

function updateHUpgraderUI(){
    let info = getHUpgradeInfo()
    if (info != null) {
        document.getElementById("hupgrader").innerHTML = `<b>[#H-${player.hyper.upgrades+1}]</b> ${info.desc.replace(/\s*\([^)]*\)/g, "")} - <b>${info.reqDesc}</b>`
    } else {
        document.getElementById("hupgrader").innerHTML = `Maxed Upgrades`
    }

    if (hamtLogs >= 1) {
        for (i=hamtLogs;i>0;i--) {
            document.getElementById("hlog-"+i).remove()
        }
    }
    for (i=player.hyper.upgrades;i>0;i--) {
        let newlog = document.createElement("p")
        let upg = getHUpgradeInfo(i-1)
        newlog.id = "hlog-"+i
        newlog.className = "hupglog"
        newlog.innerHTML = `[#H-${i}] ${upg.desc} - ${upg.reqDesc}`
        document.getElementById("hupgradeLog").appendChild(newlog);
        if (i >= hamtLogs) {
            hamtLogs = i
        }
    }
}

function clearHUpgLogs() {
    if (hamtLogs >= 1) {
        for (i=hamtLogs;i>0;i--) {
            document.getElementById("hlog-"+i).remove()
        }
    }
    hamtLogs = 0
}

function attemptToHUpgrade() {
    let info = getHUpgradeInfo()
    if (info != null && info.cur().gte(info.req)) {
        player.hyper.upgrades++
        updateHUpgraderUI()
        if (info.subF != null) info.subF()
    }
}

function hasHyperUpgrade(id) {
    return player.hyper.upgrades>=id
}

function getHyperUpgradeEffect(id) {
    return HYPERUPGS.upgrades[id].effect()
}

const HYPERUPGS = {
    upgrades: getHyperUpgTemp(),
}